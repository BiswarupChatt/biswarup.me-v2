import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useThemeMode } from "./useThemeMode";

let systemIsDark = false;
let listeners = new Set<() => void>();

const setSystemDark = (isDark: boolean) => {
  systemIsDark = isDark;
  listeners.forEach((listener) => listener());
};

beforeEach(() => {
  localStorage.clear();
  systemIsDark = false;
  listeners = new Set();
  vi.stubGlobal("matchMedia", () => ({
    get matches() {
      return systemIsDark;
    },
    addEventListener: (_type: string, listener: () => void) =>
      listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) =>
      listeners.delete(listener),
    addListener: (listener: () => void) => listeners.add(listener),
    removeListener: (listener: () => void) => listeners.delete(listener),
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("useThemeMode", () => {
  it("follows the system setting, including later changes", () => {
    const { result } = renderHook(useThemeMode);
    expect(result.current.isDarkMode).toBe(false);

    act(() => setSystemDark(true));
    expect(result.current.isDarkMode).toBe(true);
  });

  it("remembers a choice that differs from the system", () => {
    const first = renderHook(useThemeMode);
    act(() => first.result.current.toggleMode());
    first.unmount();

    const { result } = renderHook(useThemeMode);
    expect(result.current.isDarkMode).toBe(true);
  });

  it("follows the system again after switching back to its mode", () => {
    const { result } = renderHook(useThemeMode);
    act(() => result.current.toggleMode());
    act(() => result.current.toggleMode());
    expect(result.current.isDarkMode).toBe(false);

    act(() => setSystemDark(true));
    expect(result.current.isDarkMode).toBe(true);
  });

  it("ignores the value the old version saved automatically", () => {
    localStorage.setItem("theme", "light");
    systemIsDark = true;
    expect(renderHook(useThemeMode).result.current.isDarkMode).toBe(true);
  });
});
