/// <reference types="react" />

declare namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        src?: string;
        alt?: string;
        "environment-image"?: string;
        "shadow-intensity"?: string;
        autoplay?: boolean;
        ar?: boolean;
        "ar-modes"?: string;
        "camera-controls"?: boolean;
        "auto-rotate"?: boolean;
        "interaction-prompt-threshold"?: string;
        "enable-pan"?: boolean;
      };
    }
  }
  