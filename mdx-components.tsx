import type { MDXComponents } from "mdx/types";

import { ConnectionMediaComparison } from "@/features/connection-media/connection-media-comparison";
import { HostsAndDevicesExperience } from "@/features/hosts-and-devices/hosts-and-devices-experience";
import { HostsAndDevicesStaticOverview } from "@/features/hosts-and-devices/hosts-and-devices-static-overview";
import { InterviewScenario } from "@/features/lessons/interview-scenario";
import { KnowledgeCheck } from "@/features/lessons/knowledge-check";
import { LayerModelComparison } from "@/features/layer-models/layer-model-comparison";
import { EncapsulationExperience } from "@/features/layer-models/encapsulation-experience";
import { DeviceLayerScope } from "@/features/layer-models/device-layer-scope";
import { OsiLayerStackDiagram } from "@/features/layer-models/osi-layer-stack-diagram";
import { PresentationPipelineDiagram } from "@/features/layer-models/presentation-pipeline-diagram";
import { LearningObjective } from "@/features/lessons/learning-objective";
import { PremiumPreview } from "@/features/lessons/premium-preview";
import { WiresharkCheck } from "@/features/lessons/wireshark-check";
import { NetworkCommunicationPacketFlow } from "@/features/packet-flow/packet-flow-experience";
import { NetworkDeviceSymbol } from "@/features/packet-flow/network-device-symbol";
import { SwitchingComparison } from "@/features/switching/switching-comparison";
import { DeliveryScopePlayer } from "@/features/delivery-scope/delivery-scope-player";
import { RouteDecisionPlayer } from "@/features/route-decision/route-decision-player";
import { RouteDecisionExperience } from "@/features/route-decision/route-decision-experience";
import { EdgeDevicePlayer } from "@/features/edge-devices/edge-device-player";
import { FirstPacketJourneyPlayer } from "@/features/packet-flow/first-packet-journey-player";
import { EthernetFrameExplorer } from "@/features/ethernet/ethernet-frame-explorer";
import { SwitchLearningPlayer } from "@/features/switch-learning/switch-learning-player";
import { ArpLocalDeliveryPlayer } from "@/features/arp/arp-local-delivery-player";
import { ArpVariantPlayer } from "@/features/arp/arp-variant-player";
import { VlanMembershipPlayer } from "@/features/vlans/vlan-membership-player";
import { VlanTagJourneyPlayer } from "@/features/vlans/vlan-tag-journey-player";
import { RouterOnStickPlayer } from "@/features/vlans/router-on-stick-player";
import { SectionContinue } from "@/features/progress/section-continue";
import { Ipv4AddressBoundaryPlayer } from "@/features/ipv4/ipv4-address-boundary-player";
import { Ipv4BinaryExplorer } from "@/features/ipv4/ipv4-binary-explorer";
import { SubnetBoundaryPlayer } from "@/features/subnetting/subnet-boundary-player";
import { SubnetScenarioPlayer } from "@/features/subnetting/subnet-scenario-player";
import { Ipv6AddressExplorer } from "@/features/ipv6/ipv6-address-explorer";
import { NdpSlaacJourneyPlayer } from "@/features/ipv6/ndp-slaac-journey-player";
import { RoutingTableDecisionPlayer } from "@/features/routing/routing-table-decision-player";
import { HopByHopForwardingPlayer } from "@/features/routing/hop-by-hop-forwarding-player";
import { RouteSelectionPacketFlow } from "@/features/routing-fundamentals/route-selection-packet-flow";
import { RipExchangePacketFlow } from "@/features/rip/rip-exchange-packet-flow";
import { OspfAdjacencyPacketFlow } from "@/features/ospf/ospf-adjacency-packet-flow";
import { EigrpDualPacketFlow } from "@/features/eigrp/eigrp-dual-packet-flow";
import { BgpSessionEstablishmentPacketFlow } from "@/features/bgp/bgp-session-establishment-packet-flow";
import { DiffieHellmanKeyExchangePacketFlow } from "@/features/security-fundamentals/diffie-hellman-key-exchange-packet-flow";
import { TlsHandshakePacketFlow } from "@/features/tls/tls-handshake-packet-flow";
import { IpsecTunnelEstablishmentPacketFlow } from "@/features/ipsec/ipsec-tunnel-establishment-packet-flow";
import { SshKeyAuthenticationPacketFlow } from "@/features/ssh/ssh-key-authentication-packet-flow";
import { CertificateChainValidationPacketFlow } from "@/features/pki/certificate-chain-validation-packet-flow";
import { CsmaCaHiddenNodePacketFlow } from "@/features/wireless/csma-ca-hidden-node-packet-flow";
import { Wpa2HandshakeAndWpa3FixPacketFlow } from "@/features/wireless/wpa2-handshake-and-wpa3-fix-packet-flow";
import { AssociationStateMachinePacketFlow } from "@/features/wireless/association-state-machine-packet-flow";
import { StickyClientRoamingPacketFlow } from "@/features/wireless/sticky-client-roaming-packet-flow";
import { PingEvidencePlayer } from "@/features/icmp/ping-evidence-player";
import { TracerouteDiscoveryPlayer } from "@/features/icmp/traceroute-discovery-player";
import { TcpConnectionPlayer } from "@/features/transport/tcp-connection-player";
import { PortDeliveryPlayer, UdpPortDeliveryPlayer } from "@/features/transport/port-delivery-player";
import { TcpWindowPlayer } from "@/features/transport/tcp-window-player";
import { TcpFastRetransmitPlayer } from "@/features/transport/tcp-fast-retransmit-player";
import { DoraPlayer } from "@/features/dhcp/dora-player";
import { DhcpRelayPlayer } from "@/features/dhcp/relay-player";
import { LeaseTimingPlayer } from "@/features/dhcp/lease-timing-player";
import { DhcpRfcCheck } from "@/features/dhcp/rfc-check";
import { DnsResolutionPlayer } from "@/features/dns/resolution-player";
import { DnsTroubleshootingPlayer } from "@/features/dns/troubleshooting-player";
import { DnsTimingPlayer } from "@/features/dns/dns-timing-player";
import { DnsRfcCheck } from "@/features/dns/dns-rfc-check";
import { RootBootstrapPlayer } from "@/features/dns/root-bootstrap-player";
import { ServiceJourneyPlayer } from "@/features/essential-services/service-journey-player";
import { ProtocolMessageInspector } from "@/features/essential-services/protocol-message-inspector";
import { PortTransportPanel } from "@/features/essential-services/port-transport-panel";
import { ServiceTroubleshootingLab } from "@/features/essential-services/service-troubleshooting-lab";
import { CaptureAnalysisLab } from "@/features/essential-services/capture-analysis-lab";
import { RfcValidationLab } from "@/features/essential-services/rfc-validation-lab";
import { NatCaptureAnalysisLab } from "@/features/nat/nat-capture-analysis-lab";
import { NatJourneyPlayer } from "@/features/nat/nat-journey-player";
import { NatMappingLab } from "@/features/nat/nat-mapping-lab";
import { NatRfcValidationLab } from "@/features/nat/nat-rfc-validation-lab";
import { NatTroubleshootingLab } from "@/features/nat/nat-troubleshooting-lab";
import { AdvancedValidationLab } from "@/features/troubleshooting/advanced-validation-lab";
import { IncidentReportBuilder } from "@/features/troubleshooting/incident-report-builder";
import { TroubleshootingWorkspace } from "@/features/troubleshooting/troubleshooting-workspace";
import { TroubleshootingProExperience } from "@/features/troubleshooting/troubleshooting-pro-experience";
import { ProtocolFormatDiagram } from "@/features/packet-formats/protocol-format-diagram";
import { AddressFormatInspector } from "@/features/network-basics/address-format-inspector";
import { InterfaceAddressDiagram } from "@/features/network-basics/interface-address-diagram";
import { BridgeSegmentComparison } from "@/features/network-basics/bridge-segment-comparison";
import { DeviceRoleIdentifier } from "@/features/network-basics/device-role-identifier";
import { NetworkBasicsDiagram, NetworkBenefits } from "@/features/network-basics/network-basics-diagram";
import { HostRoleConversationPlayer } from "@/features/network-basics/host-role-conversation-player";
import { HostRoleClassifier } from "@/features/network-basics/host-role-classifier";
import { HostTypesGallery } from "@/features/network-basics/host-types-gallery";
import { HostInterfaceOverview, ClientServerOverview } from "@/features/network-basics/host-introduction-diagrams";
import { HubRepeaterDemo } from "@/features/network-basics/hub-repeater-demo";
import { HubPortOverview, HubSharedMediumOverview } from "@/features/network-basics/hub-introduction-diagrams";
import { LayerMatchingExercise } from "@/features/network-basics/layer-matching-exercise";
import { RouterBoundaryPlacement } from "@/features/network-basics/router-boundary-placement";
import { RouterIntroductionDiagram } from "@/features/network-basics/router-introduction-diagram";
import { SwitchPortMatcher } from "@/features/network-basics/switch-port-matcher";
import { SwitchIntroductionDiagram } from "@/features/network-basics/switch-introduction-diagram";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    AddressFormatInspector,
    InterfaceAddressDiagram,
    ArpLocalDeliveryPlayer,
    ArpVariantPlayer,
    BridgeSegmentComparison,
    ConnectionMediaComparison,
    EncapsulationExperience,
    DeviceLayerScope,
    OsiLayerStackDiagram,
    PresentationPipelineDiagram,
    DeviceRoleIdentifier,
    NetworkBasicsDiagram,
    NetworkBenefits,
    HostInterfaceOverview,
    ClientServerOverview,
    DhcpRelayPlayer,
    DhcpRfcCheck,
    DoraPlayer,
    DnsResolutionPlayer,
    DnsTroubleshootingPlayer,
    DnsTimingPlayer,
    DnsRfcCheck,
    RootBootstrapPlayer,
    ServiceJourneyPlayer,
    ProtocolMessageInspector,
    PortTransportPanel,
    ServiceTroubleshootingLab,
    CaptureAnalysisLab,
    RfcValidationLab,
    NatCaptureAnalysisLab,
    NatJourneyPlayer,
    NatMappingLab,
    NatRfcValidationLab,
    NatTroubleshootingLab,
    AdvancedValidationLab,
    IncidentReportBuilder,
    TroubleshootingWorkspace,
    TroubleshootingProExperience,
    EdgeDevicePlayer,
    EthernetFrameExplorer,
    FirstPacketJourneyPlayer,
    DeliveryScopePlayer,
    HostsAndDevicesExperience,
    HostsAndDevicesStaticOverview,
    HostRoleConversationPlayer,
    HostRoleClassifier,
    HostTypesGallery,
    HubRepeaterDemo,
    HubPortOverview,
    HubSharedMediumOverview,
    HopByHopForwardingPlayer,
    RouteSelectionPacketFlow,
    RipExchangePacketFlow,
    OspfAdjacencyPacketFlow,
    EigrpDualPacketFlow,
    BgpSessionEstablishmentPacketFlow,
    DiffieHellmanKeyExchangePacketFlow,
    TlsHandshakePacketFlow,
    IpsecTunnelEstablishmentPacketFlow,
    SshKeyAuthenticationPacketFlow,
    CertificateChainValidationPacketFlow,
    CsmaCaHiddenNodePacketFlow,
    Wpa2HandshakeAndWpa3FixPacketFlow,
    AssociationStateMachinePacketFlow,
    StickyClientRoamingPacketFlow,
    InterviewScenario,
    Ipv4AddressBoundaryPlayer,
    Ipv4BinaryExplorer,
    Ipv6AddressExplorer,
    KnowledgeCheck,
    LayerModelComparison,
    LayerMatchingExercise,
    LeaseTimingPlayer,
    LearningObjective,
    NetworkCommunicationPacketFlow,
    NetworkDeviceSymbol,
    NdpSlaacJourneyPlayer,
    PremiumPreview,
    ProtocolFormatDiagram,
    PingEvidencePlayer,
    TracerouteDiscoveryPlayer,
    TcpConnectionPlayer,
    TcpWindowPlayer,
    TcpFastRetransmitPlayer,
    PortDeliveryPlayer,
    UdpPortDeliveryPlayer,
    RouteDecisionPlayer,
    RouteDecisionExperience,
    RouterBoundaryPlacement,
    RouterIntroductionDiagram,
    RoutingTableDecisionPlayer,
    SectionContinue,
    SwitchingComparison,
    SwitchPortMatcher,
    SwitchIntroductionDiagram,
    SwitchLearningPlayer,
    SubnetBoundaryPlayer,
    SubnetScenarioPlayer,
    WiresharkCheck,
    VlanMembershipPlayer,
    VlanTagJourneyPlayer,
    RouterOnStickPlayer,
    ...components,
  };
}
