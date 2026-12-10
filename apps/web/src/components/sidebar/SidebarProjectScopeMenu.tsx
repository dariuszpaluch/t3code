import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { groupIconFallbacks } from "@t3tools/client-runtime/state/project-grouping";
import type {
  EnvironmentId,
  EnvironmentMachineKind,
  ResolvedKeybindingsConfig,
} from "@t3tools/contracts";
import { T, useGT } from "gt-react";
import { CheckIcon, FolderIcon, FolderPlusIcon, SettingsIcon } from "lucide-react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  useReducer,
  useRef,
  useState,
} from "react";

import { useOrderWhileOpen } from "~/hooks/useOrderWhileOpen";
import { useProjectPin } from "~/hooks/useProjectGroupUpdate";
import { shortcutLabelForCommand } from "~/keybindings";
import type { SidebarProjectSnapshot } from "~/sidebarProjectGrouping";
import { ProjectRowActions } from "../ProjectComboboxRow";
// # DPALUCH - changes BEGIN [nightly-20261210]: Show machine filters beside the project filters.
import { EnvironmentMachineIcon } from "../EnvironmentMachineIcon";
// # DPALUCH - changes END [nightly-20261210]
import { ProjectEnvironmentBadge } from "../ProjectEnvironmentBadge";
import { ProjectFavicon } from "../ProjectFavicon";
import { isProjectPinShortcut, ProjectPinButton } from "../ProjectPinButton";
import { ADD_PROJECT_SCOPE_ITEM_VALUE, reduceSidebarProjectScopeMenuState } from "../Sidebar.logic";
import { useVirtualizedCombobox, VirtualizedComboboxList } from "../VirtualizedComboboxList";
import { Button } from "../ui/button";
import {
  Combobox,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxPopup,
  ComboboxSearchInput,
  ComboboxTrigger,
} from "../ui/combobox";
import { TooltipScrollDismissArea } from "../ui/tooltip";
import { SidebarHeaderIconButton } from "./SidebarThreadHeader";

const ALL_PROJECTS_SCOPE_VALUE = "all";
// # DPALUCH - changes BEGIN [nightly-20261210]: Keep machine keys distinct from project keys.
const ALL_MACHINES_SCOPE_VALUE = "all-machines";
const MACHINE_SCOPE_PREFIX = "machine:";
// # DPALUCH - changes END [nightly-20261210]

const EMPTY_PROJECT_GROUP_MAP: ReadonlyMap<string, SidebarProjectSnapshot> = new Map();
const EMPTY_STRING_SET: ReadonlySet<string> = new Set();

function identityKey(value: string) {
  return value;
}

function ProjectScopeRowIcon(props: {
  readonly isSelected: boolean;
  readonly children: ReactNode;
}) {
  return (
    <span className="relative flex shrink-0">
      {props.children}
      {props.isSelected ? (
        <span className="pointer-events-none absolute -right-1 -bottom-1 grid size-3 place-items-center rounded-full bg-primary ring-2 ring-popover">
          <CheckIcon className="size-2 text-primary-foreground" strokeWidth={4} aria-hidden />
        </span>
      ) : null}
    </span>
  );
}

// # DPALUCH - changes BEGIN [nightly-20261210]: Keep machine selection independent from project selection.
// export interface SidebarProjectScopeMenuProps {
export interface SidebarProjectScopeMenuProps {
  readonly environments: ReadonlyArray<{
    readonly environmentId: EnvironmentId;
    readonly label: string;
  }>;
  readonly environmentScopeId: EnvironmentId | null;
  readonly onSetEnvironmentScopeId: (environmentId: EnvironmentId | null) => void;
  readonly scopeGroups: readonly SidebarProjectSnapshot[];
  readonly scopedProjectGroups: readonly SidebarProjectSnapshot[];
  readonly projectScopeKeys: readonly string[];
  readonly showProjectEnvironments: boolean;
  readonly primaryEnvironmentId: EnvironmentId | null;
  readonly environmentMachineById: ReadonlyMap<EnvironmentId, EnvironmentMachineKind>;
  readonly keybindings: ResolvedKeybindingsConfig;
  readonly onSetProjectScopeKeys: (keys: readonly string[]) => void;
  readonly onToggleProjectScopeKey: (key: string) => void;
  readonly onOpenProjectSettings: (projectGroup: SidebarProjectSnapshot) => void;
  readonly onOpenAddProject: () => void;
}
// # DPALUCH - changes END [nightly-20261210]

/**
 * Isolated sidebar project scope dropdown. Keeps transient open/search state and virtualized
 * list work out of `Sidebar` so opening or filtering never re-renders thread rows.
 */
// # DPALUCH - changes BEGIN [nightly-20261210]: Preserve machine filtering inside upstream's isolated virtualized menu.
/* oxlint-disable t3code/no-low-value-comments -- Fork policy retains the upstream function before its replacement. */
// export function SidebarProjectScopeMenu({
//   scopeGroups,
//   scopedProjectGroups,
//   projectScopeKeys,
//   showProjectEnvironments,
//   primaryEnvironmentId,
//   environmentMachineById,
//   keybindings,
//   onSetProjectScopeKeys,
//   onToggleProjectScopeKey,
//   onOpenProjectSettings,
//   onOpenAddProject,
// }: SidebarProjectScopeMenuProps) {
//   const gt = useGT();
//   const [menuState, dispatchMenu] = useReducer(reduceSidebarProjectScopeMenuState, {
//     open: false,
//     query: "",
//   });
//   const [popupMounted, setPopupMounted] = useState(false);
//   const hasPopupContent = menuState.open || popupMounted;
//   const baseFilter = ComboboxPrimitive.useFilter();
//   const { canPinProjectGroup, toggleProjectGroupPin } = useProjectPin();
//   const combobox = useVirtualizedCombobox();
//   // Safari may click after Ctrl+click opens settings; suppress that selection until the picker reopens.
//   const suppressNextScopeChangeRef = useRef(false);
//
//   // Keeping string keys available while closed lets Base UI track selectedIndex before open
//   // without allocating row maps or search sets.
//   const baseKeys: readonly string[] = [
//     ADD_PROJECT_SCOPE_ITEM_VALUE,
//     ALL_PROJECTS_SCOPE_VALUE,
//     ...scopeGroups.map((project) => project.projectKey),
//   ];
//   const projectGroupByScopeKey: ReadonlyMap<string, SidebarProjectSnapshot> = hasPopupContent
//     ? new Map(scopeGroups.map((project) => [project.projectKey, project] as const))
//     : EMPTY_PROJECT_GROUP_MAP;
//
//   // Pinning from a row keeps rows in place while the menu is open.
//   const orderedKeys = useOrderWhileOpen(baseKeys, identityKey, hasPopupContent);
//
//   const projectScopeKeySet: ReadonlySet<string> = hasPopupContent
//     ? new Set(projectScopeKeys)
//     : EMPTY_STRING_SET;
//
//   const selectedKey =
//     projectScopeKeys.length > 1
//       ? null
//       : (orderedKeys.find((key) => key === (projectScopeKeys[0] ?? ALL_PROJECTS_SCOPE_VALUE)) ??
//         ALL_PROJECTS_SCOPE_VALUE);
//
//   const initialSelectedIndex =
//     hasPopupContent && projectScopeKeys.length > 0 ? orderedKeys.indexOf(projectScopeKeys[0]!) : -1;
//
//   const normalizedQuery = hasPopupContent ? menuState.query.trim().normalize("NFC") : "";
//   const filteredKeys: readonly string[] =
//     !hasPopupContent || normalizedQuery.length === 0
//       ? orderedKeys
//       : orderedKeys.filter((key) => {
//           if (key === ALL_PROJECTS_SCOPE_VALUE || key === ADD_PROJECT_SCOPE_ITEM_VALUE) {
//             return false;
//           }
//           const project = projectGroupByScopeKey.get(key);
//           return (
//             project !== undefined &&
//             baseFilter.contains(project.displayName.normalize("NFC"), normalizedQuery)
//           );
//         });
//
//   const labelForKey = (key: string) => {
//     if (key === ADD_PROJECT_SCOPE_ITEM_VALUE) return gt`Add project`;
//     if (key === ALL_PROJECTS_SCOPE_VALUE) return gt`All projects`;
//     return projectGroupByScopeKey.get(key)?.displayName ?? key;
//   };
//
//   const pinShortcutLabel = hasPopupContent
//     ? shortcutLabelForCommand(keybindings, "thread.pin")
//     : null;
//
//   const handleProjectSettings = (
//     event: ReactMouseEvent<HTMLElement> | ReactKeyboardEvent<HTMLInputElement>,
//     projectGroup: SidebarProjectSnapshot,
//   ) => {
//     event.preventDefault();
//     event.stopPropagation();
//     suppressNextScopeChangeRef.current = true;
//     combobox.clearHighlight();
//     dispatchMenu({ type: "project-settings-opened" });
//     onOpenProjectSettings(projectGroup);
//   };
//
//   const commitKeySelection = (key: string) => {
//     if (key === ADD_PROJECT_SCOPE_ITEM_VALUE) {
//       dispatchMenu({ type: "open-changed", open: false });
//       onOpenAddProject();
//       return;
//     }
//     if (key === ALL_PROJECTS_SCOPE_VALUE) {
//       onSetProjectScopeKeys([]);
//     } else {
//       onSetProjectScopeKeys([key]);
//     }
//   };
//
//   const listExtraData = {
//     projectScopeKeys,
//     showProjectEnvironments,
//     primaryEnvironmentId,
//     environmentMachineById,
//     pinShortcutLabel,
//     scopeGroups,
//   };
//
//   return (
//     <Combobox
//       items={orderedKeys}
//       filteredItems={filteredKeys}
//       autoHighlight
//       virtualized
//       itemToStringLabel={labelForKey}
//       open={menuState.open}
//       onOpenChange={(open, eventDetails) => {
//         if (eventDetails.isCanceled) return;
//         if (open) {
//           suppressNextScopeChangeRef.current = false;
//           setPopupMounted(true);
//         }
//         if (!open) combobox.clearHighlight();
//         dispatchMenu({ type: "open-changed", open });
//       }}
//       onOpenChangeComplete={(open) => {
//         if (!open) setPopupMounted(false);
//       }}
//       onItemHighlighted={(key, eventDetails) => {
//         combobox.onItemHighlighted(menuState.open, key, eventDetails);
//       }}
//       value={selectedKey}
//       onValueChange={(key, eventDetails) => {
//         if (suppressNextScopeChangeRef.current) {
//           suppressNextScopeChangeRef.current = false;
//           return;
//         }
//         if (!key) return;
//         if (
//           key !== ADD_PROJECT_SCOPE_ITEM_VALUE &&
//           key !== ALL_PROJECTS_SCOPE_VALUE &&
//           eventDetails.event instanceof MouseEvent &&
//           eventDetails.event.shiftKey
//         ) {
//           // Canceling skips Base UI's commit, which would freeze the search query, and its close.
//           eventDetails.cancel();
//           onToggleProjectScopeKey(key);
//           return;
//         }
//         commitKeySelection(key);
//       }}
//     >
//       <ComboboxTrigger
//         render={
//           <SidebarHeaderIconButton
//             label={
//               scopedProjectGroups.length > 0
//                 ? gt`Projects: ${{
//                     projects: scopedProjectGroups.map((project) => project.displayName).join(", "),
//                   }}`
//                 : gt`Projects`
//             }
//           />
//         }
//       >
//         {scopedProjectGroups.length > 1 ? (
//           <span className="flex shrink-0">
//             {scopedProjectGroups.slice(0, 2).map((project, index) => (
//               <span
//                 key={project.projectKey}
//                 className={
//                   index === 0 ? "flex" : "-ml-1 flex rounded-[25%] bg-sidebar ring-2 ring-sidebar"
//                 }
//               >
//                 <ProjectFavicon
//                   project={project}
//                   fallbackProjects={groupIconFallbacks(project.memberProjects, project)}
//                   className="size-3.5"
//                 />
//               </span>
//             ))}
//           </span>
//         ) : scopedProjectGroups[0] ? (
//           <span className="flex shrink-0">
//             <ProjectFavicon
//               project={scopedProjectGroups[0]}
//               fallbackProjects={groupIconFallbacks(
//                 scopedProjectGroups[0].memberProjects,
//                 scopedProjectGroups[0],
//               )}
//               className="size-4"
//             />
//           </span>
//         ) : (
//           <FolderIcon className="size-4" />
//         )}
//       </ComboboxTrigger>
//       {/* Refocusing the trigger after a pointer close shows its focus ring and opens its tooltip. */}
//       <ComboboxPopup
//         align="start"
//         collisionAvoidance={{ side: "flip", align: "shift" }}
//         className="w-[min(18rem,var(--available-width))] overflow-hidden"
//         finalFocus={(closeType) => closeType === "keyboard"}
//         render={<TooltipScrollDismissArea holdPositionOnExit />}
//       >
//         <ComboboxSearchInput
//           aria-label={gt`Search projects`}
//           placeholder={gt`Search projects...`}
//           value={menuState.query}
//           onKeyDown={(event) => {
//             if (event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229) {
//               return;
//             }
//             const scopeKey = combobox.getHighlightedKey();
//             const project = scopeKey ? projectGroupByScopeKey.get(scopeKey) : null;
//             // The thread pin shortcut pins the highlighted project here.
//             if (
//               project &&
//               canPinProjectGroup(project) &&
//               isProjectPinShortcut(event, keybindings)
//             ) {
//               event.preventDefault();
//               event.stopPropagation();
//               toggleProjectGroupPin(project);
//               return;
//             }
//             if (event.ctrlKey || event.altKey || event.metaKey) return;
//             if (event.shiftKey && event.key === "Enter") {
//               if (!project) return;
//               event.preventDefault();
//               onToggleProjectScopeKey(project.projectKey);
//               return;
//             }
//             if (event.key !== "ContextMenu" && !(event.shiftKey && event.key === "F10")) {
//               return;
//             }
//             if (project) handleProjectSettings(event, project);
//           }}
//           onChange={(event) => {
//             dispatchMenu({
//               type: "query-changed",
//               query: event.target.value,
//             });
//           }}
//         />
//         <ComboboxEmpty>
//           <T>No matching projects.</T>
//         </ComboboxEmpty>
//         <VirtualizedComboboxList
//           items={filteredKeys}
//           controller={combobox}
//           extraData={listExtraData}
//           initialSelectedIndex={initialSelectedIndex}
//           searchQuery={menuState.query}
//           aria-multiselectable
//           renderItem={(key, index) => {
//             const label = labelForKey(key);
//             if (key === ADD_PROJECT_SCOPE_ITEM_VALUE) {
//               return (
//                 <ComboboxItem
//                   key={key}
//                   index={index}
//                   aria-posinset={index + 1}
//                   aria-setsize={filteredKeys.length}
//                   hideIndicator
//                   value={key}
//                 >
//                   <FolderPlusIcon className="size-4 shrink-0" />
//                   <span className="min-w-0 truncate text-sm">{label}</span>
//                   {/* Keeps "Add project" as tall as the project rows. */}
//                   <span className="ml-auto size-7 shrink-0 sm:size-6" />
//                 </ComboboxItem>
//               );
//             }
//             const project = projectGroupByScopeKey.get(key) ?? null;
//             const isSelected = project
//               ? projectScopeKeySet.has(key)
//               : projectScopeKeys.length === 0;
//             return (
//               <ComboboxItem
//                 key={key}
//                 index={index}
//                 aria-posinset={index + 1}
//                 aria-setsize={filteredKeys.length}
//                 hideIndicator
//                 value={key}
//                 aria-selected={isSelected}
//                 // The icon badge marks selection; Base UI's single value would shade one row.
//                 data-selected={undefined}
//                 onContextMenu={(event) => {
//                   if (project) handleProjectSettings(event, project);
//                 }}
//               >
//                 <ProjectScopeRowIcon isSelected={isSelected}>
//                   {project ? (
//                     <ProjectFavicon
//                       project={project}
//                       fallbackProjects={groupIconFallbacks(project.memberProjects, project)}
//                       className="size-4 shrink-0"
//                       defer
//                     />
//                   ) : (
//                     <FolderIcon className="size-4 shrink-0" />
//                   )}
//                 </ProjectScopeRowIcon>
//                 <span className="min-w-0 truncate text-sm">{label}</span>
//                 {project && showProjectEnvironments ? (
//                   <ProjectEnvironmentBadge
//                     group={project}
//                     primaryEnvironmentId={primaryEnvironmentId}
//                     machineByEnvironmentId={environmentMachineById}
//                   />
//                 ) : null}
//                 {project ? (
//                   <ProjectRowActions
//                     pin={
//                       canPinProjectGroup(project) ? (
//                         <ProjectPinButton
//                           name={project.displayName}
//                           pinned={project.pinned}
//                           shortcutLabel={pinShortcutLabel}
//                           onToggle={() => toggleProjectGroupPin(project)}
//                         />
//                       ) : null
//                     }
//                     settings={
//                       <Button
//                         size="icon-xs"
//                         variant="ghost-muted"
//                         tabIndex={-1}
//                         aria-hidden="true"
//                         title={gt`Project settings for ${{ project: project.displayName }}`}
//                         onPointerDown={(event) => event.stopPropagation()}
//                         onClick={(event) => {
//                           handleProjectSettings(event, project);
//                         }}
//                       >
//                         <SettingsIcon className="size-3.5" />
//                       </Button>
//                     }
//                   />
//                 ) : (
//                   // Keeps "All projects" as tall as the project rows.
//                   <span className="ml-auto size-7 shrink-0 sm:size-6" />
//                 )}
//               </ComboboxItem>
//             );
//           }}
//         />
//       </ComboboxPopup>
//     </Combobox>
//   );
// }
/* oxlint-enable t3code/no-low-value-comments */
export function SidebarProjectScopeMenu({
  environments,
  environmentScopeId,
  onSetEnvironmentScopeId,
  scopeGroups,
  scopedProjectGroups,
  projectScopeKeys,
  showProjectEnvironments,
  primaryEnvironmentId,
  environmentMachineById,
  keybindings,
  onSetProjectScopeKeys,
  onToggleProjectScopeKey,
  onOpenProjectSettings,
  onOpenAddProject,
}: SidebarProjectScopeMenuProps) {
  const gt = useGT();
  const [menuState, dispatchMenu] = useReducer(reduceSidebarProjectScopeMenuState, {
    open: false,
    query: "",
  });
  const [popupMounted, setPopupMounted] = useState(false);
  const hasPopupContent = menuState.open || popupMounted;
  const baseFilter = ComboboxPrimitive.useFilter();
  const { canPinProjectGroup, toggleProjectGroupPin } = useProjectPin();
  const combobox = useVirtualizedCombobox();
  // Safari may click after Ctrl+click opens settings; suppress that selection until the picker reopens.
  const suppressNextScopeChangeRef = useRef(false);

  // Keeping string keys available while closed lets Base UI track selectedIndex before open
  // without allocating row maps or search sets.
  const baseKeys: readonly string[] = [
    ADD_PROJECT_SCOPE_ITEM_VALUE,
    ALL_MACHINES_SCOPE_VALUE,
    ...environments.map((environment) => `${MACHINE_SCOPE_PREFIX}${environment.environmentId}`),
    ALL_PROJECTS_SCOPE_VALUE,
    ...scopeGroups.map((project) => project.projectKey),
  ];
  const projectGroupByScopeKey: ReadonlyMap<string, SidebarProjectSnapshot> = hasPopupContent
    ? new Map(scopeGroups.map((project) => [project.projectKey, project] as const))
    : EMPTY_PROJECT_GROUP_MAP;

  const environmentByScopeKey = new Map<string, (typeof environments)[number]>(
    (hasPopupContent ? environments : []).map(
      (environment) =>
        [`${MACHINE_SCOPE_PREFIX}${environment.environmentId}`, environment] as const,
    ),
  );
  const selectedMachine = environments.find(
    (environment) => environment.environmentId === environmentScopeId,
  );

  // Pinning from a row keeps rows in place while the menu is open.
  const orderedKeys = useOrderWhileOpen(baseKeys, identityKey, hasPopupContent);

  const projectScopeKeySet: ReadonlySet<string> = hasPopupContent
    ? new Set(projectScopeKeys)
    : EMPTY_STRING_SET;

  const selectedKey =
    projectScopeKeys.length > 1
      ? null
      : (orderedKeys.find(
          (key) =>
            key ===
            (projectScopeKeys[0] ??
              (environmentScopeId === null
                ? ALL_PROJECTS_SCOPE_VALUE
                : `${MACHINE_SCOPE_PREFIX}${environmentScopeId}`)),
        ) ?? ALL_PROJECTS_SCOPE_VALUE);

  const initialSelectedIndex =
    hasPopupContent && selectedKey !== null ? orderedKeys.indexOf(selectedKey) : -1;

  const normalizedQuery = hasPopupContent ? menuState.query.trim().normalize("NFC") : "";
  const filteredKeys: readonly string[] =
    !hasPopupContent || normalizedQuery.length === 0
      ? orderedKeys
      : orderedKeys.filter((key) => {
          if (
            key === ALL_PROJECTS_SCOPE_VALUE ||
            key === ALL_MACHINES_SCOPE_VALUE ||
            key === ADD_PROJECT_SCOPE_ITEM_VALUE
          ) {
            return false;
          }
          const label =
            environmentByScopeKey.get(key)?.label ?? projectGroupByScopeKey.get(key)?.displayName;
          return (
            label !== undefined && baseFilter.contains(label.normalize("NFC"), normalizedQuery)
          );
        });

  const labelForKey = (key: string) => {
    if (key === ADD_PROJECT_SCOPE_ITEM_VALUE) return gt`Add project`;
    if (key === ALL_PROJECTS_SCOPE_VALUE) return gt`All projects`;
    if (key === ALL_MACHINES_SCOPE_VALUE) return gt`All machines`;
    return (
      environmentByScopeKey.get(key)?.label ?? projectGroupByScopeKey.get(key)?.displayName ?? key
    );
  };

  const pinShortcutLabel = hasPopupContent
    ? shortcutLabelForCommand(keybindings, "thread.pin")
    : null;

  const handleProjectSettings = (
    event: ReactMouseEvent<HTMLElement> | ReactKeyboardEvent<HTMLInputElement>,
    projectGroup: SidebarProjectSnapshot,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    suppressNextScopeChangeRef.current = true;
    combobox.clearHighlight();
    dispatchMenu({ type: "project-settings-opened" });
    onOpenProjectSettings(projectGroup);
  };

  const commitKeySelection = (key: string) => {
    if (key === ADD_PROJECT_SCOPE_ITEM_VALUE) {
      dispatchMenu({ type: "open-changed", open: false });
      onOpenAddProject();
      return;
    }
    if (key === ALL_MACHINES_SCOPE_VALUE) {
      onSetEnvironmentScopeId(null);
      return;
    }
    const environment = environmentByScopeKey.get(key);
    if (environment) {
      onSetEnvironmentScopeId(environment.environmentId);
      return;
    }
    if (key === ALL_PROJECTS_SCOPE_VALUE) {
      onSetProjectScopeKeys([]);
    } else {
      onSetProjectScopeKeys([key]);
    }
  };

  const listExtraData = {
    environments,
    environmentScopeId,
    projectScopeKeys,
    showProjectEnvironments,
    primaryEnvironmentId,
    environmentMachineById,
    pinShortcutLabel,
    scopeGroups,
  };

  return (
    <Combobox
      items={orderedKeys}
      filteredItems={filteredKeys}
      autoHighlight
      virtualized
      itemToStringLabel={labelForKey}
      open={menuState.open}
      onOpenChange={(open, eventDetails) => {
        if (eventDetails.isCanceled) return;
        if (open) {
          suppressNextScopeChangeRef.current = false;
          setPopupMounted(true);
        }
        if (!open) combobox.clearHighlight();
        dispatchMenu({ type: "open-changed", open });
      }}
      onOpenChangeComplete={(open) => {
        if (!open) setPopupMounted(false);
      }}
      onItemHighlighted={(key, eventDetails) => {
        combobox.onItemHighlighted(menuState.open, key, eventDetails);
      }}
      value={selectedKey}
      onValueChange={(key, eventDetails) => {
        if (suppressNextScopeChangeRef.current) {
          suppressNextScopeChangeRef.current = false;
          return;
        }
        if (!key) return;
        if (
          key !== ADD_PROJECT_SCOPE_ITEM_VALUE &&
          key !== ALL_PROJECTS_SCOPE_VALUE &&
          key !== ALL_MACHINES_SCOPE_VALUE &&
          !environmentByScopeKey.has(key) &&
          eventDetails.event instanceof MouseEvent &&
          eventDetails.event.shiftKey
        ) {
          // Canceling skips Base UI's commit, which would freeze the search query, and its close.
          eventDetails.cancel();
          onToggleProjectScopeKey(key);
          return;
        }
        commitKeySelection(key);
      }}
    >
      <ComboboxTrigger
        render={
          <SidebarHeaderIconButton
            label={
              selectedMachine
                ? gt`Filter threads by project or machine${{
                    selection: `: ${[selectedMachine.label, ...scopedProjectGroups.map((project) => project.displayName)].join(", ")}`,
                  }}`
                : scopedProjectGroups.length > 0
                  ? gt`Projects: ${{ projects: scopedProjectGroups.map((project) => project.displayName).join(", ") }}`
                  : gt`Projects`
            }
          />
        }
      >
        {scopedProjectGroups.length > 1 ? (
          <span className="flex shrink-0">
            {scopedProjectGroups.slice(0, 2).map((project, index) => (
              <span
                key={project.projectKey}
                className={
                  index === 0 ? "flex" : "-ml-1 flex rounded-[25%] bg-sidebar ring-2 ring-sidebar"
                }
              >
                <ProjectFavicon
                  project={project}
                  fallbackProjects={groupIconFallbacks(project.memberProjects, project)}
                  className="size-3.5"
                />
              </span>
            ))}
          </span>
        ) : scopedProjectGroups[0] ? (
          <span className="flex shrink-0">
            <ProjectFavicon
              project={scopedProjectGroups[0]}
              fallbackProjects={groupIconFallbacks(
                scopedProjectGroups[0].memberProjects,
                scopedProjectGroups[0],
              )}
              className="size-4"
            />
          </span>
        ) : environmentScopeId !== null ? (
          <EnvironmentMachineIcon
            kind={environmentMachineById.get(environmentScopeId) ?? "server"}
            className="size-4"
          />
        ) : (
          <FolderIcon className="size-4" />
        )}
      </ComboboxTrigger>
      {/* Refocusing the trigger after a pointer close shows its focus ring and opens its tooltip. */}
      <ComboboxPopup
        align="start"
        collisionAvoidance={{ side: "flip", align: "shift" }}
        className="w-[min(18rem,var(--available-width))] overflow-hidden"
        finalFocus={(closeType) => closeType === "keyboard"}
        render={<TooltipScrollDismissArea holdPositionOnExit />}
      >
        <ComboboxSearchInput
          aria-label={gt`Search projects or machines`}
          placeholder={gt`Search filters...`}
          value={menuState.query}
          onKeyDown={(event) => {
            if (event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229) {
              return;
            }
            const scopeKey = combobox.getHighlightedKey();
            const project = scopeKey ? projectGroupByScopeKey.get(scopeKey) : null;
            // The thread pin shortcut pins the highlighted project here.
            if (
              project &&
              canPinProjectGroup(project) &&
              isProjectPinShortcut(event, keybindings)
            ) {
              event.preventDefault();
              event.stopPropagation();
              toggleProjectGroupPin(project);
              return;
            }
            if (event.ctrlKey || event.altKey || event.metaKey) return;
            if (event.shiftKey && event.key === "Enter") {
              if (!project) return;
              event.preventDefault();
              onToggleProjectScopeKey(project.projectKey);
              return;
            }
            if (event.key !== "ContextMenu" && !(event.shiftKey && event.key === "F10")) {
              return;
            }
            if (project) handleProjectSettings(event, project);
          }}
          onChange={(event) => {
            dispatchMenu({
              type: "query-changed",
              query: event.target.value,
            });
          }}
        />
        <ComboboxEmpty>
          <T>No matching projects or machines.</T>
        </ComboboxEmpty>
        <VirtualizedComboboxList
          items={filteredKeys}
          controller={combobox}
          extraData={listExtraData}
          initialSelectedIndex={initialSelectedIndex}
          searchQuery={menuState.query}
          aria-multiselectable
          renderItem={(key, index) => {
            const label = labelForKey(key);
            if (key === ADD_PROJECT_SCOPE_ITEM_VALUE) {
              return (
                <ComboboxItem
                  key={key}
                  index={index}
                  aria-posinset={index + 1}
                  aria-setsize={filteredKeys.length}
                  hideIndicator
                  value={key}
                >
                  <FolderPlusIcon className="size-4 shrink-0" />
                  <span className="min-w-0 truncate text-sm">{label}</span>
                  {/* Keeps "Add project" as tall as the project rows. */}
                  <span className="ml-auto size-7 shrink-0 sm:size-6" />
                </ComboboxItem>
              );
            }
            const project = projectGroupByScopeKey.get(key) ?? null;
            const environment = environmentByScopeKey.get(key);
            const isSelected =
              (key === ALL_MACHINES_SCOPE_VALUE && environmentScopeId === null) ||
              (environment !== undefined && environment.environmentId === environmentScopeId) ||
              (project !== null && projectScopeKeySet.has(key)) ||
              (key === ALL_PROJECTS_SCOPE_VALUE && projectScopeKeys.length === 0);
            return (
              <ComboboxItem
                key={key}
                index={index}
                aria-posinset={index + 1}
                aria-setsize={filteredKeys.length}
                hideIndicator
                value={key}
                aria-selected={isSelected}
                // The icon badge marks selection; Base UI's single value would shade one row.
                data-selected={undefined}
                onContextMenu={(event) => {
                  if (project) handleProjectSettings(event, project);
                }}
              >
                <ProjectScopeRowIcon isSelected={isSelected}>
                  {key === ALL_MACHINES_SCOPE_VALUE || environment ? (
                    <EnvironmentMachineIcon
                      kind={
                        environment
                          ? (environmentMachineById.get(environment.environmentId) ?? "server")
                          : "desktop"
                      }
                      className="size-4 shrink-0"
                    />
                  ) : project ? (
                    <ProjectFavicon
                      project={project}
                      fallbackProjects={groupIconFallbacks(project.memberProjects, project)}
                      className="size-4 shrink-0"
                      defer
                    />
                  ) : (
                    <FolderIcon className="size-4 shrink-0" />
                  )}
                </ProjectScopeRowIcon>
                <span className="min-w-0 truncate text-sm">{label}</span>
                {project && showProjectEnvironments ? (
                  <ProjectEnvironmentBadge
                    group={project}
                    primaryEnvironmentId={primaryEnvironmentId}
                    machineByEnvironmentId={environmentMachineById}
                  />
                ) : null}
                {project ? (
                  <ProjectRowActions
                    pin={
                      canPinProjectGroup(project) ? (
                        <ProjectPinButton
                          name={project.displayName}
                          pinned={project.pinned}
                          shortcutLabel={pinShortcutLabel}
                          onToggle={() => toggleProjectGroupPin(project)}
                        />
                      ) : null
                    }
                    settings={
                      <Button
                        size="icon-xs"
                        variant="ghost-muted"
                        tabIndex={-1}
                        aria-hidden="true"
                        title={gt`Project settings for ${{ project: project.displayName }}`}
                        onPointerDown={(event) => event.stopPropagation()}
                        onClick={(event) => {
                          handleProjectSettings(event, project);
                        }}
                      >
                        <SettingsIcon className="size-3.5" />
                      </Button>
                    }
                  />
                ) : (
                  // Keeps "All projects" as tall as the project rows.
                  <span className="ml-auto size-7 shrink-0 sm:size-6" />
                )}
              </ComboboxItem>
            );
          }}
        />
      </ComboboxPopup>
    </Combobox>
  );
}
// # DPALUCH - changes END [nightly-20261210]
