import "server-only";

import type {
  AuthorizedLessonContent,
  LessonContentKey,
  LessonContentRegistry,
  ViewerAccess,
} from "./lesson-content.types";

export type { LessonContentModule } from "./lesson-content.types";

// GENERATED FILE — do not hand-edit the `lessonImports` registry below.
// Run `npm run generate:lesson-content-registry` after adding a lesson to
// the catalog or adding/removing one of its .public/.account/.pro.mdx files.
// A content test fails if this file falls out of sync with the catalog and
// the content files actually on disk.

const lessonImports = {
  "networking-foundations/how-networks-communicate": {
    public: () => import("@/content/networking-foundations/how-networks-communicate.public.mdx"),
  },
  "networking-foundations/hosts-and-network-devices": {
    public: () => import("@/content/networking-foundations/hosts-and-network-devices.public.mdx"),
  },
  "networking-foundations/hubs": {
    public: () => import("@/content/networking-foundations/hubs.public.mdx"),
  },
  "networking-foundations/bridges": {
    public: () => import("@/content/networking-foundations/bridges.public.mdx"),
  },
  "networking-foundations/switches": {
    public: () => import("@/content/networking-foundations/switches.public.mdx"),
  },
  "networking-foundations/routers-default-gateways-and-network-boundaries": {
    public: () => import("@/content/networking-foundations/routers-default-gateways-and-network-boundaries.public.mdx"),
  },
  "networking-foundations/physical-and-logical-addressing": {
    public: () => import("@/content/networking-foundations/physical-and-logical-addressing.public.mdx"),
  },
  "networking-foundations/osi-and-tcp-ip-models": {
    public: () => import("@/content/networking-foundations/osi-and-tcp-ip-models.public.mdx"),
  },
  "networking-foundations/computer-network-basics-final-quiz": {
    public: () => import("@/content/networking-foundations/computer-network-basics-final-quiz.public.mdx"),
    account: () => import("@/content/networking-foundations/computer-network-basics-final-quiz.account.mdx"),
  },
  "networking-foundations/cables-fibre-wireless-and-network-connections": {
    public: () => import("@/content/networking-foundations/cables-fibre-wireless-and-network-connections.public.mdx"),
    account: () => import("@/content/networking-foundations/cables-fibre-wireless-and-network-connections.account.mdx"),
  },
  "networking-foundations/unicast-broadcast-and-multicast-communication": {
    public: () => import("@/content/networking-foundations/unicast-broadcast-and-multicast-communication.public.mdx"),
    account: () => import("@/content/networking-foundations/unicast-broadcast-and-multicast-communication.account.mdx"),
  },
  "networking-foundations/ethernet-frames-and-mac-addresses": {
    public: () => import("@/content/networking-foundations/ethernet-frames-and-mac-addresses.public.mdx"),
    account: () => import("@/content/networking-foundations/ethernet-frames-and-mac-addresses.account.mdx"),
  },
  "networking-foundations/how-switches-learn-and-forward": {
    public: () => import("@/content/networking-foundations/how-switches-learn-and-forward.public.mdx"),
    account: () => import("@/content/networking-foundations/how-switches-learn-and-forward.account.mdx"),
  },
  "networking-foundations/arp-and-local-delivery": {
    public: () => import("@/content/networking-foundations/arp-and-local-delivery.public.mdx"),
    account: () => import("@/content/networking-foundations/arp-and-local-delivery.account.mdx"),
  },
  "networking-foundations/vlans-access-ports-and-trunks": {
    public: () => import("@/content/networking-foundations/vlans-access-ports-and-trunks.public.mdx"),
    account: () => import("@/content/networking-foundations/vlans-access-ports-and-trunks.account.mdx"),
  },
  "networking-foundations/ipv4-addressing": {
    public: () => import("@/content/networking-foundations/ipv4-addressing.public.mdx"),
    account: () => import("@/content/networking-foundations/ipv4-addressing.account.mdx"),
  },
  "networking-foundations/subnetting-fundamentals": {
    public: () => import("@/content/networking-foundations/subnetting-fundamentals.public.mdx"),
    account: () => import("@/content/networking-foundations/subnetting-fundamentals.account.mdx"),
  },
  "networking-foundations/ipv6-fundamentals": {
    public: () => import("@/content/networking-foundations/ipv6-fundamentals.public.mdx"),
    account: () => import("@/content/networking-foundations/ipv6-fundamentals.account.mdx"),
  },
  "networking-foundations/routing-tables-and-default-routes": {
    public: () => import("@/content/networking-foundations/routing-tables-and-default-routes.public.mdx"),
    account: () => import("@/content/networking-foundations/routing-tables-and-default-routes.account.mdx"),
  },
  "networking-foundations/icmp-ping-and-path-discovery": {
    public: () => import("@/content/networking-foundations/icmp-ping-and-path-discovery.public.mdx"),
    account: () => import("@/content/networking-foundations/icmp-ping-and-path-discovery.account.mdx"),
  },
  "networking-foundations/tcp-reliable-transport": {
    public: () => import("@/content/networking-foundations/tcp-reliable-transport.public.mdx"),
    account: () => import("@/content/networking-foundations/tcp-reliable-transport.account.mdx"),
  },
  "networking-foundations/udp-datagrams-and-ports": {
    public: () => import("@/content/networking-foundations/udp-datagrams-and-ports.public.mdx"),
    account: () => import("@/content/networking-foundations/udp-datagrams-and-ports.account.mdx"),
  },
  "networking-foundations/dhcp-and-automatic-address-configuration": {
    public: () => import("@/content/networking-foundations/dhcp-and-automatic-address-configuration.public.mdx"),
    account: () => import("@/content/networking-foundations/dhcp-and-automatic-address-configuration.account.mdx"),
    pro: () => import("@/content/networking-foundations/dhcp-and-automatic-address-configuration.pro.mdx"),
  },
  "networking-foundations/dns-and-name-resolution": {
    public: () => import("@/content/networking-foundations/dns-and-name-resolution.public.mdx"),
    account: () => import("@/content/networking-foundations/dns-and-name-resolution.account.mdx"),
    pro: () => import("@/content/networking-foundations/dns-and-name-resolution.pro.mdx"),
  },
  "networking-foundations/http-https-tls-and-essential-network-services": {
    public: () => import("@/content/networking-foundations/http-https-tls-and-essential-network-services.public.mdx"),
    account: () => import("@/content/networking-foundations/http-https-tls-and-essential-network-services.account.mdx"),
    pro: () => import("@/content/networking-foundations/http-https-tls-and-essential-network-services.pro.mdx"),
  },
  "networking-foundations/access-points-modems-onts-and-firewalls": {
    public: () => import("@/content/networking-foundations/access-points-modems-onts-and-firewalls.public.mdx"),
    account: () => import("@/content/networking-foundations/access-points-modems-onts-and-firewalls.account.mdx"),
  },
  "networking-foundations/nat-pat-and-the-complete-internet-packet-journey": {
    public: () => import("@/content/networking-foundations/nat-pat-and-the-complete-internet-packet-journey.public.mdx"),
    account: () => import("@/content/networking-foundations/nat-pat-and-the-complete-internet-packet-journey.account.mdx"),
    pro: () => import("@/content/networking-foundations/nat-pat-and-the-complete-internet-packet-journey.pro.mdx"),
  },
  "networking-foundations/first-packet-journey-through-a-small-network": {
    public: () => import("@/content/networking-foundations/first-packet-journey-through-a-small-network.public.mdx"),
    account: () => import("@/content/networking-foundations/first-packet-journey-through-a-small-network.account.mdx"),
  },
  "networking-foundations/systematic-network-troubleshooting-capstone": {
    public: () => import("@/content/networking-foundations/systematic-network-troubleshooting-capstone.public.mdx"),
    account: () => import("@/content/networking-foundations/systematic-network-troubleshooting-capstone.account.mdx"),
    pro: () => import("@/content/networking-foundations/systematic-network-troubleshooting-capstone.pro.mdx"),
  },
  "routing-protocols/routing-fundamentals": {
    public: () => import("@/content/routing-protocols/routing-fundamentals.public.mdx"),
    account: () => import("@/content/routing-protocols/routing-fundamentals.account.mdx"),
  },
  "routing-protocols/rip": {
    public: () => import("@/content/routing-protocols/rip.public.mdx"),
    account: () => import("@/content/routing-protocols/rip.account.mdx"),
  },
  "routing-protocols/ospf": {
    public: () => import("@/content/routing-protocols/ospf.public.mdx"),
    account: () => import("@/content/routing-protocols/ospf.account.mdx"),
  },
  "routing-protocols/eigrp": {
    public: () => import("@/content/routing-protocols/eigrp.public.mdx"),
    account: () => import("@/content/routing-protocols/eigrp.account.mdx"),
  },
  "routing-protocols/bgp": {
    public: () => import("@/content/routing-protocols/bgp.public.mdx"),
    account: () => import("@/content/routing-protocols/bgp.account.mdx"),
  },
  "security-protocols/security-fundamentals": {
    public: () => import("@/content/security-protocols/security-fundamentals.public.mdx"),
    account: () => import("@/content/security-protocols/security-fundamentals.account.mdx"),
  },
  "security-protocols/pki": {
    public: () => import("@/content/security-protocols/pki.public.mdx"),
    account: () => import("@/content/security-protocols/pki.account.mdx"),
  },
  "security-protocols/tls": {
    public: () => import("@/content/security-protocols/tls.public.mdx"),
    account: () => import("@/content/security-protocols/tls.account.mdx"),
  },
  "security-protocols/tls-attacks-and-hardening": {
    public: () => import("@/content/security-protocols/tls-attacks-and-hardening.public.mdx"),
    account: () => import("@/content/security-protocols/tls-attacks-and-hardening.account.mdx"),
  },
  "security-protocols/ipsec": {
    public: () => import("@/content/security-protocols/ipsec.public.mdx"),
    account: () => import("@/content/security-protocols/ipsec.account.mdx"),
  },
  "security-protocols/ssh": {
    public: () => import("@/content/security-protocols/ssh.public.mdx"),
    account: () => import("@/content/security-protocols/ssh.account.mdx"),
  },
  "wireless-networking/wireless-fundamentals": {
    public: () => import("@/content/wireless-networking/wireless-fundamentals.public.mdx"),
    account: () => import("@/content/wireless-networking/wireless-fundamentals.account.mdx"),
  },
  "wireless-networking/wifi-security": {
    public: () => import("@/content/wireless-networking/wifi-security.public.mdx"),
    account: () => import("@/content/wireless-networking/wifi-security.account.mdx"),
  },
  "wireless-networking/80211-standards-and-association": {
    public: () => import("@/content/wireless-networking/80211-standards-and-association.public.mdx"),
    account: () => import("@/content/wireless-networking/80211-standards-and-association.account.mdx"),
  },
  "wireless-networking/wireless-site-design-and-roaming": {
    public: () => import("@/content/wireless-networking/wireless-site-design-and-roaming.public.mdx"),
    account: () => import("@/content/wireless-networking/wireless-site-design-and-roaming.account.mdx"),
  },
  "networking-foundations/hubs-bridges-and-switches": {
    public: () => import("@/content/networking-foundations/hubs-bridges-and-switches.public.mdx"),
    account: () => import("@/content/networking-foundations/hubs-bridges-and-switches.account.mdx"),
  },
} satisfies LessonContentRegistry;

async function loadFromRegistry(
  registry: LessonContentRegistry,
  key: LessonContentKey,
  access: ViewerAccess,
): Promise<AuthorizedLessonContent> {
  const blocks = registry[key];

  if (!blocks) throw new Error("LESSON_CONTENT_NOT_FOUND");

  return {
    public: blocks.public ? await blocks.public() : undefined,
    account:
      access !== "anonymous" && blocks.account ? await blocks.account() : undefined,
    pro: access === "pro" && blocks.pro ? await blocks.pro() : undefined,
  };
}

export function createAuthorizedLessonContentLoader(registry: LessonContentRegistry) {
  return (key: LessonContentKey, access: ViewerAccess) =>
    loadFromRegistry(registry, key, access);
}

export async function loadAuthorizedLessonContent(
  key: LessonContentKey,
  access: ViewerAccess,
): Promise<AuthorizedLessonContent> {
  return loadFromRegistry(lessonImports, key, access);
}
