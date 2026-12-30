import type { HTMLAttributes } from "react";

type EuiElementAttributes = HTMLAttributes<HTMLElement>;

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "eui-button": EuiElementAttributes & {
        action?: string;
        color?: string;
        fullwidth?: boolean;
        label?: string;
        padding?: string;
        text?: string;
        type?: string;
        variant?: string;
        "font-color"?: string;
      };
      "eui-card": EuiElementAttributes & {
        variant?: string;
        "icon-bg-color"?: string;
      };
      "eui-figure": EuiElementAttributes & {
        src?: string;
        alt?: string;
        caption?: string;
        url?: string;
      };
      "eui-grid": EuiElementAttributes & {
        columns?: string;
        gap?: string;
        container?: boolean;
        extrasmall?: string;
        small?: string;
        medium?: string;
        large?: string;
        extralarge?: string;
        narrow?: boolean;
        condensed?: boolean;
        "flex-direction"?: string;
        "justify-content"?: string;
      };
      "eui-input": EuiElementAttributes & {
        type?: string;
        value?: string;
        placeholder?: string;
        name?: string;
        disabled?: boolean;
        readonly?: boolean;
        required?: boolean;
        variant?: string;
        padding?: string;
        color?: string;
        fullwidth?: boolean;
        label?: string;
        "font-color"?: string;
      };
      "eui-modal": EuiElementAttributes & {
        open?: boolean;
      };
      "eui-toast": EuiElementAttributes & {
        text?: string;
        type?: "success" | "warning" | "info" | "error" | "critical";
        timeout?: number | string;
        "success-color"?: string;
        "warning-color"?: string;
        "info-color"?: string;
        "error-color"?: string;
        "critical-color"?: string;
      };
    }
  }
}
