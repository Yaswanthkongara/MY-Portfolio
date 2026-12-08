import { Fragment, useEffect, useRef, useState } from "react";
import { Icon } from "./shared.jsx";

export default function CommandPalette({ actions }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const search = query.trim().toLowerCase();
  const matches = actions.filter(({ label, keywords = "", group }) =>
    (label + " " + keywords + " " + group).toLowerCase().includes(search),
  );

  function open() {
    const dialog = dialogRef.current;
    if (dialog.open) return;
    setQuery("");
    setActiveIndex(0);
    dialog.showModal();
    inputRef.current.focus();
  }

  useEffect(() => {
    function handleShortcut(event) {
      if (event.defaultPrevented) return;

      const dialog = dialogRef.current;
      const typing = event.target instanceof Element &&
        (event.target.closest("input, textarea, select, [contenteditable=true]") || event.target.isContentEditable);
      const commandKey = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const slash = event.key === "/" && !typing && !dialog.open && !event.ctrlKey && !event.metaKey && !event.altKey;

      if (!commandKey && !slash) return;
      event.preventDefault();
      if (dialog.open) dialog.close();
      else open();
    }

    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  function run(action) {
    if (!action) return;
    dialogRef.current.close();
    action.run();
  }

  function navigate(event) {
    if (!["ArrowDown", "ArrowUp", "Enter", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (!matches.length) return;
    if (event.key === "Enter") {
      run(matches[activeIndex]);
      return;
    }

    let next = 0;
    if (event.key === "ArrowDown") next = (activeIndex + 1) % matches.length;
    if (event.key === "ArrowUp") next = (activeIndex - 1 + matches.length) % matches.length;
    if (event.key === "End") next = matches.length - 1;
    setActiveIndex(next);
    document.getElementById("cmdk-opt-" + next)?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }

  return (
    <>
      <button className="cmdk-open" id="cmdk-open" type="button" aria-label="Search and quick actions"
        aria-haspopup="dialog" title="Search (Ctrl / ⌘ + K)" onClick={open}>
        <Icon name="search" />
        <span className="cmdk-open__hint" aria-hidden="true"><kbd>⌘</kbd><kbd>K</kbd></span>
      </button>
      <dialog className="cmdk" ref={dialogRef} aria-label="Search and quick actions"
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className="cmdk__panel">
          <div className="cmdk__search">
            <Icon name="search" />
            <input className="cmdk__input" ref={inputRef} type="text" role="combobox"
              aria-label="Search sections, theme, and links" aria-expanded="true" aria-controls="cmdk-list"
              aria-autocomplete="list" aria-activedescendant={matches.length ? "cmdk-opt-" + activeIndex : undefined}
              placeholder="Search sections, theme, links…" autoComplete="off" spellCheck={false}
              value={query} onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); }}
              onKeyDown={navigate} />
            <kbd className="cmdk__esc">Esc</kbd>
          </div>
          <ul className="cmdk__list" id="cmdk-list" role="listbox" aria-label="Results">
            {matches.length === 0 && <li className="cmdk__empty" role="presentation">No matches.</li>}
            {matches.map((action, index) => (
              <Fragment key={action.group + action.label}>
                {(index === 0 || matches[index - 1].group !== action.group) &&
                  <li className="cmdk__group" role="presentation">{action.group}</li>}
                <li className={"cmdk__item" + (activeIndex === index ? " is-active" : "")}
                  id={"cmdk-opt-" + index} role="option" aria-selected={activeIndex === index}
                  onPointerMove={() => setActiveIndex(index)} onClick={() => run(action)}>
                  <span className="cmdk__item-icon"><Icon name={action.icon} /></span>
                  <span className="cmdk__item-label">{action.label}</span>
                </li>
              </Fragment>
            ))}
          </ul>
          <div className="cmdk__foot" aria-hidden="true">
            <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd>↵</kbd> select</span>
            <span><kbd>esc</kbd> close</span>
          </div>
        </div>
      </dialog>
    </>
  );
}
