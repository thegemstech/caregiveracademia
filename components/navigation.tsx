"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { Action, Brand } from "./ui";
import { useSite } from "./site";
import { apply } from "@/lib/courses";

function Links({
  mobile = false,
  close,
}: {
  mobile?: boolean;
  close: () => void;
}) {
  const { nav } = useSite();
  const path = usePathname().replace(/\/$/, "") || "/";
  const [opened, change] = useState("");
  const container = useRef<HTMLElement>(null);
  useEffect(() => {
    function dismiss(e: Event) {
      if (!container.current?.contains(e.target as Node)) change("");
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);
  return (
    <nav
      aria-label={mobile ? "Mobile navigation" : "Main navigation"}
      ref={container}
      className={mobile ? "mobile-links" : "main-nav"}
      onKeyDown={(e) => {
        if (e.key === "Escape" && opened) {
          e.preventDefault();
          container.current
            ?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
            ?.focus();
          change("");
        }
      }}
    >
      {nav.map((item) => {
        const active =
          item.path === path ||
          !!item.links?.some(
            ({ path: url }) => path === url || path.startsWith(url + "/"),
          );
        const open = opened === item.name;
        const id = (mobile ? "drawer-" : "nav-") + item.name;
        const select = () => {
          change("");
          close();
        };
        return (
          <div className={"nav-item " + (active ? "active" : "")} key={id}>
            <div className="nav-line">
              <Link
                href={item.path}
                aria-current={item.path === path ? "page" : undefined}
                onClick={select}
              >
                {item.name}
              </Link>
              {item.links && (
                <button
                  onClick={() => change(open ? "" : item.name)}
                  aria-label={item.name + " menu"}
                  aria-controls={id}
                  aria-expanded={open}
                >
                  <ChevronDown size={15} />
                </button>
              )}
            </div>
            {item.links && (
              <div id={id} hidden={!open} className="flyout">
                {item.links.map(({ name, path: url }) =>
                  url.startsWith("http") ? (
                    <a
                      key={url}
                      href={url}
                      onClick={select}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {name} <ExternalLink size={15} />
                    </a>
                  ) : (
                    <Link href={url} key={url} onClick={select}>
                      {name}
                    </Link>
                  ),
                )}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export function Header() {
  const drawer = useRef<HTMLDialogElement>(null);
  const close = () => drawer.current?.close();
  return (
    <header className="site-head">
      <div className="wrap head-row">
        <Brand />
        <Links close={close} />
        <Action className="btn nav-cta" href="/contact#counselling">
          <MessageCircle size={18} />
          Free counselling
        </Action>
        <button
          className="menu-trigger"
          aria-haspopup="dialog"
          onClick={() => drawer.current?.showModal()}
        >
          <Menu size={21} />
          Menu
        </button>
        <dialog
          className="drawer"
          ref={drawer}
          aria-label="Navigation menu"
          onClick={(e) => {
            if (e.target === drawer.current) close();
          }}
        >
          <div className="drawer-inner">
            <div className="flex justify-between items-center">
              <Brand onNavigate={close} />
              <button
                className="iconbtn"
                onClick={close}
                aria-label="Close menu"
              >
                <X />
              </button>
            </div>
            <Links close={close} mobile />
            <Link onClick={close} className="btn" href="/contact#counselling">
              <MessageCircle size={18} />
              Free counselling
            </Link>
          </div>
        </dialog>
      </div>
    </header>
  );
}
export function MobileActions() {
  const route = usePathname();
  const path = route.replace(/\/$/, "") || "/";
  const [visible, setVisible] = useState(false);
  const { bySlug, ask } = useSite();
  const course = bySlug(path.split("/")[2]);
  useEffect(() => {
    const update = () => {
      const intro = document.querySelector("[data-intro]");
      const footer = document.querySelector("footer");
      setVisible(
        !!intro &&
          intro.getBoundingClientRect().bottom <= 76 &&
          (!footer || footer.getBoundingClientRect().top > window.innerHeight),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [route]);
  if (!visible || (!course && !["/", "/courses", "/fees"].includes(path)))
    return null;
  return (
    <div className="bottom-actions">
      <Action className="btn outline" href={ask(course)}>
        <MessageCircle size={16} />
        WhatsApp
      </Action>
      <Action className="btn" href={apply(course)}>
        Apply in Butwal
      </Action>
    </div>
  );
}
