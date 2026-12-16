<script lang="ts">
  import { scramble } from '$lib/utils/ScrambleAction';

  interface Props {
    id?: string;
    onclick?: () => void;
    color?: string;
    variant?: 'primary' | 'secondary';
    children?: import('svelte').Snippet;
    class?: string;
    disabled?: boolean;
  }

  const {
    id,
    onclick,
    color = '#00ff41',
    variant = 'primary',
    children,
    class: className = '',
    disabled = false,
  }: Props = $props();

  $effect(() => {
    // Aggressive logging for any color change
    const label = node?.textContent?.trim() || 'unlabeled';
    const isValid = !!(color && typeof color === 'string' && color.startsWith('#'));

    // console.log(`[CyberButton:${label}] color updated:`, {
    //   color,
    //   type: typeof color,
    //   isValid,
    // });

    if (!isValid) {
      console.warn(`[CyberButton:${label}] INVALID COLOR! Falling back to default green.`);
    }
  });

  let node = $state<HTMLElement>();
</script>

<button
  {id}
  bind:this={node}
  class="cyber-button {variant} {className}"
  style:--glow-color={color || '#00ff41'}
  style:--border-color={color || '#00ff41'}
  {onclick}
  {disabled}
>
  <span class="accent-bar"></span>
  <span class="glitch-layer" aria-hidden="true">{@render children?.()}</span>
  <span class="content" use:scramble>{@render children?.()}</span>
  <span class="glitch-layer" aria-hidden="true">{@render children?.()}</span>
</button>

<style>
  .cyber-button {
    position: relative;
    background: var(--control-bg);
    border: 1px solid var(--border-color);
    color: var(--border-color);
    padding: 8px 14px;
    font-family: var(--font-ui);
    font-size: 1rem;
    font-weight: bold;
    text-transform: uppercase;
    cursor: pointer;
    overflow: hidden;
    transition: all 0.2s ease;
    clip-path: polygon(
      0 0,
      calc(100% - 12px) 0,
      100% 12px,
      100% 100%,
      12px 100%,
      0 calc(100% - 12px)
    );
    min-width: 116px;
    min-height: 44px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
  }

  .cyber-button.secondary {
    clip-path: polygon(
      12px 0,
      100% 0,
      100% calc(100% - 12px),
      calc(100% - 12px) 100%,
      0 100%,
      0 12px
    );
  }

  .accent-bar {
    position: absolute;
    left: 0;
    top: 0;
    width: 4px;
    height: 100%;
    background: var(--border-color);
    transition: all 0.2s ease;
  }

  .cyber-button.secondary .accent-bar {
    left: auto;
    right: 0;
  }

  .cyber-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--glow-color);
    opacity: 0;
    transition: opacity 0.2s ease;
    z-index: -1;
  }

  .cyber-button:hover,
  .cyber-button:focus-visible {
    color: black;
    text-shadow: none;
    box-shadow: 0 0 15px var(--glow-color);
    outline: none;
    transform: translateY(-2px);
  }

  .cyber-button:hover .accent-bar,
  .cyber-button:focus-visible .accent-bar {
    background: black;
  }

  .cyber-button:hover::before,
  .cyber-button:focus-visible::before {
    opacity: 1;
  }

  :global(:root[data-theme='light']) .cyber-button {
    color: #141716;
    border-color: rgba(var(--theme-color-rgb, 0, 255, 65), 0.52);
    box-shadow: inset 0 0 0 1px rgba(20, 23, 22, 0.03);
  }

  :global(:root[data-theme='light']) .cyber-button::before {
    background: rgba(20, 23, 22, 0.1);
  }

  :global(:root[data-theme='light']) .cyber-button:hover,
  :global(:root[data-theme='light']) .cyber-button:focus-visible {
    color: #111514;
    box-shadow:
      0 0 0 1px rgba(var(--theme-color-rgb, 0, 255, 65), 0.24),
      0 12px 24px var(--shadow-color);
  }

  :global(:root[data-theme='light']) .cyber-button:hover .accent-bar,
  :global(:root[data-theme='light']) .cyber-button:focus-visible .accent-bar {
    background: #111514;
  }

  .cyber-button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
    filter: grayscale(1);
    transform: none !important;
    box-shadow: none !important;
  }

  .cyber-button:disabled .accent-bar {
    opacity: 0.5;
  }

  .cyber-button:disabled::before {
    display: none;
  }

  .cyber-button:disabled .glitch-layer {
    display: none !important;
  }

  .content {
    position: relative;
    z-index: 1;
    display: inline-block;
    letter-spacing: 1px;
  }

  /* Glitch Effect */
  .glitch-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: none;
    justify-content: center;
    align-items: center;
    z-index: 0;
    opacity: 0.8;
  }

  .cyber-button:hover .glitch-layer,
  .cyber-button:focus-visible .glitch-layer {
    display: flex;
    animation: glitch 0.3s infinite;
  }

  .glitch-layer:nth-child(2) {
    color: #ff003c; /* Cyber Red */
    left: -2px;
    clip-path: polygon(0 0, 100% 0, 100% 33%, 0 33%);
  }

  .glitch-layer:nth-child(4) {
    color: #00e5ff; /* Cyber Cyan */
    left: 2px;
    clip-path: polygon(0 67%, 100% 67%, 100% 100%, 0 100%);
  }

  @keyframes glitch {
    0% {
      transform: translate(0);
    }
    20% {
      transform: translate(-2px, 2px);
    }
    40% {
      transform: translate(-2px, -2px);
    }
    60% {
      transform: translate(2px, 2px);
    }
    80% {
      transform: translate(2px, -2px);
    }
    100% {
      transform: translate(0);
    }
  }
</style>
