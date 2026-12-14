import type { PacketFlowScenario, PacketFlowStep } from "./packet-flow.schema";
import { NetworkDeviceSymbol, type NetworkDeviceSymbolKind } from "./network-device-symbol";

type NetworkTopologyProps = Readonly<{
  scenario: PacketFlowScenario;
  step: PacketFlowStep;
  reducedMotion: boolean;
  electricalSignal?: Readonly<{ playing: boolean; speed: number }>;
  selectedDeviceId?: string;
  onDeviceSelect?: (deviceId: string) => void;
  packetTravelDurationMs?: number;
  packetMotion?: "svg" | "dhcp-css";
  forceMotion?: boolean;
  packetAnimationPlaying?: boolean;
}>;

function isLinkActive(linkId: string, step: PacketFlowStep): boolean {
  return step.activeLinkIds.includes(linkId);
}

function getActiveText(scenario: PacketFlowScenario, step: PacketFlowStep): string {
  const deviceNames = scenario.devices
    .filter((device) => step.activeDeviceIds.includes(device.id))
    .map((device) => device.label);
  const linkNames = scenario.links
    .filter((link) => step.activeLinkIds.includes(link.id))
    .map((link) => {
      const from = scenario.devices.find((device) => device.id === link.from);
      const to = scenario.devices.find((device) => device.id === link.to);
      return from && to ? `${from.label} to ${to.label}` : link.id;
    });
  const parts = [deviceNames.join(", "), linkNames.length ? `link ${linkNames.join(", ")}` : ""].filter(Boolean);

  return `Active: ${parts.join("; ") || "none"}`;
}

const PACKET_MARKER_VERTICAL_OFFSET = 30;
const TOPOLOGY_VIEW_WIDTH = 800;
const TOPOLOGY_DEFAULT_VIEW_HEIGHT = 270;
const TOPOLOGY_DEVICE_TOP_MARGIN = 40;
const TOPOLOGY_DEVICE_BOTTOM_MARGIN = 80;

function topologyViewBox(devices: readonly { y: number }[]): string {
  const deviceYs = devices.map((device) => device.y);
  const top = Math.min(0, Math.min(...deviceYs) - TOPOLOGY_DEVICE_TOP_MARGIN);
  const bottom = Math.max(TOPOLOGY_DEFAULT_VIEW_HEIGHT, Math.max(...deviceYs) + TOPOLOGY_DEVICE_BOTTOM_MARGIN);
  return `0 ${top} ${TOPOLOGY_VIEW_WIDTH} ${bottom - top}`;
}

function insetLinkPoint(
  from: { x: number; y: number },
  to: { x: number; y: number },
  fromEnd: boolean,
): { x: number; y: number } {
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  if (!distance) return from;
  const inset = Math.min(72, distance / 3);
  const ratio = inset / distance;
  return fromEnd
    ? { x: to.x - (to.x - from.x) * ratio, y: to.y - (to.y - from.y) * ratio }
    : { x: from.x + (to.x - from.x) * ratio, y: from.y + (to.y - from.y) * ratio };
}

function deviceSymbolKind(device: PacketFlowScenario["devices"][number]): NetworkDeviceSymbolKind {
  const identity = `${device.id} ${device.label} ${device.role}`.toLowerCase();
  if (identity.includes("printer")) return "printer";
  if (identity.includes("laptop")) return "laptop";
  if (identity.includes("firewall") || identity.includes("security boundary")) return "firewall";
  if (identity.includes("access point") || identity.includes("wireless bridge")) return "access-point";
  if (identity.includes("hub") || identity.includes("bridge")) return "switch";
  if (identity.includes("switch") || identity.includes("lan forwarding")) return "switch";
  if (identity.includes("router") || identity.includes("gateway")) return "router";
  if (identity.includes("provider") || identity.includes("internet") || identity.includes("cloud")) return "provider";
  if (identity.includes("server")) return "server";
  return "host";
}

export function NetworkTopology({
  scenario,
  step,
  reducedMotion,
  electricalSignal,
  selectedDeviceId,
  onDeviceSelect,
  packetTravelDurationMs = 600,
  packetMotion = "svg",
  forceMotion = false,
  packetAnimationPlaying = true,
}: NetworkTopologyProps) {
  const devicesById = new Map(scenario.devices.map((device) => [device.id, device]));
  const packet = step.packet;
  const packetTravels = packet
    ? scenario.links.flatMap((link) => {
        if (!step.activeLinkIds.includes(link.id)) return [];
        const otherId = link.from === packet.from
          ? link.to
          : link.to === packet.from
            ? link.from
            : undefined;
        if (!otherId || (!packet.fanOut && otherId !== packet.to)) return [];
        const from = devicesById.get(packet.from);
        const to = devicesById.get(otherId);
        if (!from || !to) return [];
        const start = insetLinkPoint(from, to, false);
        const end = insetLinkPoint(from, to, true);
        return [{
          link,
          destinationId: otherId,
          start,
          end,
        }];
      })
    : [];
  const titleId = `${scenario.id}-topology-title`;
  const descriptionId = `${scenario.id}-topology-description`;
  const packetHasArrived = packetMotion === "dhcp-css" && packet?.settled === true;

  return (
    <div
      className={`network-topology${reducedMotion ? " network-topology--reduced-motion" : ""}`}
      data-reduced-motion={reducedMotion ? "true" : undefined}
      data-motion-override={forceMotion ? "true" : undefined}
    >
      <svg viewBox={topologyViewBox(scenario.devices)} role={onDeviceSelect ? "group" : "img"} aria-labelledby={titleId} aria-describedby={descriptionId}>
        <title id={titleId}>{scenario.title}</title>
        <desc id={descriptionId}>Topology order: {scenario.devices.map((device) => device.label).join(", ")}. Current step: {step.title}. {step.explanation}</desc>
        <g className="network-topology__links">
          {scenario.links.map((link) => {
            const from = devicesById.get(link.from);
            const to = devicesById.get(link.to);
            if (!from || !to) return null;
            const active = isLinkActive(link.id, step);
            const lineStart = insetLinkPoint(from, to, false);
            const lineEnd = insetLinkPoint(from, to, true);

            return (
              <g key={link.id}>
                <line
                  className={`network-topology__link${active ? " network-topology__link--active" : ""}`}
                  data-active={active ? "true" : undefined}
                  data-link-id={link.id}
                  x1={lineStart.x}
                  y1={lineStart.y}
                  x2={lineEnd.x}
                  y2={lineEnd.y}
                />
              </g>
            );
          })}
        </g>
        {electricalSignal && packet ? packetTravels.map(({ link, start, end }) => (
          <path
            key={`${step.id}-${link.id}`}
            className="network-topology__electrical-signal"
            data-electrical-signal="true"
            data-link-id={link.id}
            data-from={packet.from}
            data-to={packet.to}
            data-playing={electricalSignal.playing ? "true" : "false"}
            d={`M${start.x} ${start.y} L${end.x} ${end.y}`}
            pathLength={100}
            aria-hidden="true"
            style={{ animationDuration: `${1.5 / electricalSignal.speed}s` }}
          />
        )) : null}
        {electricalSignal && packet ? packetTravels.map(({ link, start, end }) => (
          <g
            key={`${step.id}-${link.id}-packet`}
            className="network-topology__packet-marker network-topology__packet-marker--signal"
            data-signal-packet="true"
            data-link-id={link.id}
            data-from={packet.from}
            data-to={packet.to}
            data-playing={electricalSignal.playing ? "true" : "false"}
            aria-hidden="true"
            transform={`translate(${end.x} ${end.y})`}
            style={{
              animationDuration: `${1.5 / electricalSignal.speed}s`,
              "--packet-start-x": `${start.x}px`,
              "--packet-start-y": `${start.y}px`,
              "--packet-end-x": `${end.x}px`,
              "--packet-end-y": `${end.y}px`,
            } as React.CSSProperties}
          >
            <circle r="12" />
            <path data-packet-envelope="true" d="M-7-5h14v10H-7zM-7-3l7 6 7-6" />
          </g>
        )) : null}
        {!electricalSignal && packet ? packetTravels.map(({ link, destinationId, start, end }) => {
          const packetState = packetHasArrived && selectedDeviceId
            ? destinationId === selectedDeviceId ? "emphasized" : "muted"
            : undefined;
          return (
          <g
            key={`${step.id}-${link.id}`}
            className={`network-topology__packet-marker${packet.broadcast ? " network-topology__packet-marker--broadcast" : ""}${reducedMotion ? " network-topology__packet-marker--discrete" : ""}${packetMotion === "dhcp-css" && !reducedMotion && !packetHasArrived ? " network-topology__packet-marker--travel" : ""}${packetState ? ` network-topology__packet-marker--${packetState}` : ""}`}
            data-broadcast={packet.broadcast ? "true" : undefined}
            data-packet-marker="true"
            data-link-id={link.id}
            data-from={packet.from}
            data-to={packet.to}
            data-step-id={step.id}
            data-packet-state={packetState}
            data-playing={packetAnimationPlaying ? "true" : "false"}
            aria-hidden="true"
            transform={packetMotion === "dhcp-css" && !reducedMotion && !packetHasArrived
              ? `translate(${start.x} ${start.y - PACKET_MARKER_VERTICAL_OFFSET})`
              : `translate(${end.x} ${end.y - PACKET_MARKER_VERTICAL_OFFSET})`}
            style={packetMotion === "dhcp-css" && !reducedMotion && !packetHasArrived ? {
              animationDuration: `${packetTravelDurationMs}ms`,
              "--packet-travel-duration": `${packetTravelDurationMs}ms`,
              "--packet-travel-x": `${end.x - start.x}px`,
              "--packet-travel-y": `${end.y - start.y}px`,
            } as React.CSSProperties : undefined}
          >
            {!reducedMotion && packetMotion === "svg" ? (
              <animateTransform
                attributeName="transform"
                type="translate"
                from={`${start.x} ${start.y - PACKET_MARKER_VERTICAL_OFFSET}`}
                to={`${end.x} ${end.y - PACKET_MARKER_VERTICAL_OFFSET}`}
                dur={`${packetTravelDurationMs}ms`}
                calcMode="linear"
                fill="freeze"
              />
            ) : null}
            <circle r="17" />
            <path data-packet-envelope="true" d="M-9-6h18v12H-9zM-9-4l9 7 9-7" />
          </g>
          );
        }) : null}
        <g className="network-topology__devices">
          {scenario.devices.map((device) => {
            const active = step.activeDeviceIds.includes(device.id);
            const symbolKind = deviceSymbolKind(device);
            const selectableProps = onDeviceSelect
              ? {
                  role: "button",
                  tabIndex: 0,
                  "aria-label": `Explore ${device.label}`,
                  "aria-pressed": selectedDeviceId === device.id,
                  onClick: () => onDeviceSelect(device.id),
                  onKeyDown: (event: React.KeyboardEvent<SVGGElement>) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onDeviceSelect(device.id);
                    }
                  },
                } as const
              : {};
            return (
              <g
                key={device.id}
                className={`network-topology__device${active ? " network-topology__device--active" : ""}`}
                data-active={active ? "true" : undefined}
                data-device-id={device.id}
                transform={`translate(${device.x} ${device.y})`}
                {...selectableProps}
              >
                <NetworkDeviceSymbol kind={symbolKind} />
                <text textAnchor="middle" y="48">{device.label}</text>
                <text className="network-topology__device-role" textAnchor="middle" y="64">{device.role}</text>
              </g>
            );
          })}
        </g>
      </svg>
      {scenario.links.some(({ fromInterface, toInterface }) => fromInterface || toInterface) ? (
        <ul aria-label="Link interfaces" className="network-topology__interfaces">
          {scenario.links.map((link) => {
            const from = devicesById.get(link.from);
            const to = devicesById.get(link.to);
            return (
              <li data-active={step.activeLinkIds.includes(link.id) || undefined} key={link.id}>
                <span>{from?.label}: <strong>{link.fromInterface ?? "interface not labelled"}</strong></span>
                <span aria-hidden="true">↔</span>
                <span>{to?.label}: <strong>{link.toInterface ?? "interface not labelled"}</strong></span>
              </li>
            );
          })}
        </ul>
      ) : null}
      <p className="network-topology__active-text">{getActiveText(scenario, step)}</p>
    </div>
  );
}
