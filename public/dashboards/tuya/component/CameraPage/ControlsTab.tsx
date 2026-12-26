import React from "react";

/**
 * Esses toggles viviam na config do Frigate (detecção de objetos, gravação,
 * capturas, rastreamento automático): sem o Frigate, não há mais o que ligar
 * ou desligar aqui — quem detecta movimento agora é o firmware da própria
 * câmera, sempre ativo.
 */
export function ControlsTab() {
  return (
    <p className="text-sm text-mist-400">
      Esses controles dependiam do Frigate e ficaram indisponíveis com ele desligado.
    </p>
  );
}
