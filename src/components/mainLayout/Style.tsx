export function Style() {
  return (
    <style>{`
            body {
                overflow: hidden;
            }

            #main-layout {
                --header-height: min(25vh, 350px);
                height: 100vh;
                width: 100vw;
                min-width: 100vw;
                max-width: 100vw;
                overflow-y: auto;
                overscroll-behavior: contain;
                scrollbar-width: thin;
                scrollbar-color: rgba(82, 120, 255, 0.65) transparent;
            }

            #main-layout::-webkit-scrollbar {
                width: 8px;
                height: 8px;
            }

            #main-layout::-webkit-scrollbar-button,
            #main-layout::-webkit-scrollbar-button:vertical:start,
            #main-layout::-webkit-scrollbar-button:vertical:end,
            #main-layout::-webkit-scrollbar-button:horizontal:start,
            #main-layout::-webkit-scrollbar-button,
            #main-layout::-webkit-scrollbar-button:horizontal:start,
            #main-layout::-webkit-scrollbar-button:horizontal:end,
            #main-layout::-webkit-scrollbar-button:vertical:start,
            #main-layout::-webkit-scrollbar-button:vertical:end {
                display: none !important;
                width: 0 !important;
                height: 0 !important;
                background: transparent !important;
            }

            #main-layout::-webkit-scrollbar-track {
                background: transparent;
            }

            #main-layout::-webkit-scrollbar-thumb {
                background-color: rgba(82, 120, 255, 0.65);
                border-radius: 999px;
                border: 1px solid rgba(255, 255, 255, 0.08);
            }

            #main-layout::-webkit-scrollbar-thumb:hover {
                background-color: rgba(118, 160, 255, 0.85);
            }

            .header {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                height: var(--header-height);
                min-height: 0;
                overflow: visible;
                border-bottom: 1px solid #1d2628;
                z-index: 100;
                backdrop-filter: blur(12px);
            }

            .header-background {
                position: absolute;
                inset: 0;
                z-index: 0;
                height: 100%;
                overflow: hidden;
            }

            .header-background .slick-slider,
            .header-background .slick-list,
            .header-background .slick-track,
            .header-background .slick-slide > div {
                height: 100%;
            }

            .header-background .slick-list {
                cursor: default;
            }

            .header-background .slick-list.slick-initialized:hover {
                cursor: default;
            }

            .header-background .slick-list.slick-dragging,
            .header-background .slick-track.slick-dragging {
                cursor: grabbing;
            }

            .header-content button,
            .header-content a,
            .header-content input,
            .header-content [role="button"],
            .header-content .MuiButton-root,
            .header-content .MuiIconButton-root,
            .header-content .MuiFormControlLabel-root,
            .header-content .MuiSwitch-root {
                cursor: pointer;
            }

            .header-slide {
                height: 100%;
            }

            .header-slide img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            .header-background .slick-arrow,
            .header-background .slick-dots {
                z-index: 4;
            }

            .header-background .slick-arrow {
                opacity: 0;
                visibility: hidden;
                top: calc(50% - 4px) !important;
                left: 16px !important;
                right: auto !important;
                transform: none !important;
                transition: opacity 180ms ease, background-color 180ms ease;
            }

            .header-background .slick-next {
                right: 16px !important;
                left: auto !important;
            }

            .header-background .slick-prev::before,
            .header-background .slick-next::before {
                content: none;
            }

            .header-background .slick-arrow:hover {
                opacity: 1;
            }

            .header-background:hover .slick-arrow {
                opacity: 1;
                visibility: visible;
            }

            .header-background .slick-arrow:hover {
                background-color: rgba(0, 0, 0, 0.58) !important;
            }

            .header-overlay {
                position: absolute;
                inset: 0;
                background: linear-gradient(
                    180deg,
                    rgba(11, 16, 17, 0.7) 0%,
                    rgba(11, 16, 17, 0.45) 35%,
                    rgba(11, 16, 17, 0.6) 100%
                );
                z-index: 1;
                pointer-events: none;
            }

            .header-content {
                position: relative;
                z-index: 6;
                margin: 0 auto;
                height: calc(var(--header-height) - 12px);
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 24px;
                pointer-events: none;
            }

            .header-content > * {
                pointer-events: auto;
            }

            .header-content > * {
                pointer-events: auto;
            }

            .logo {
                display: flex;
                align-items: center;
                color: #f5f5f5;
            }

            .logo-icon {
                height: 18px;
                width: auto;
            }

            nav {
                display: flex;
                gap: 32px;
            }

            nav a {
                color: #f5f5f5;
                text-decoration: none;
                font-size: 14px;
                opacity: 0.6;
                transition: opacity 0.2s;
            }

            nav a:hover {
                opacity: 1;
            }

            .content {
                padding-top: 0;
                display: flex;
                flex-direction: column;
            }

            .content section[id] {
                scroll-margin-top: 24px;
            }

            .hero {
                height: calc(var(--header-height) - 20px);
                display: flex;
                justify-content: center;
                align-items: center;
                text-align: center;
                padding: 20px;
            }

            .hero p {
                font-size: 16px;
                color: #f5f5f5;
                margin: 0;
            }

            .placeholder-section {
                height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .placeholder-logo {
                width: clamp(200px, 40vw, 400px);
                height: auto;
                color: #f5f5f5;
                opacity: 0.04;
            }

            @media (max-width: 600px) {
                nav {
                    gap: 20px;
                }

                nav a {
                    font-size: 13px;
                }

                .section-navigation a {
                    padding: 8px 7px !important;
                    font-size: 12px !important;
                }
            }

            @media (max-width: 360px) {
                .section-navigation {
                    gap: 2px !important;
                    min-width: 288px !important;
                }

                .section-navigation a {
                    padding: 7px 5px !important;
                    font-size: 11px !important;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .header {
                    transition: none;
                }
            }
        `}</style>
  );
}
