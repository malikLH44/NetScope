package model

import (
	"time"

	flowpb "github.com/cilium/cilium/api/v1/flow"
)

// FlowEvent is the normalized representation of a Hubble network flow.
type FlowEvent struct {
	UUID                 string    `json:"uuid"`
	Timestamp            time.Time `json:"timestamp"`
	SourceIP             string    `json:"source_ip,omitempty"`
	DestinationIP        string    `json:"destination_ip,omitempty"`
	SourcePort           *uint32   `json:"source_port,omitempty"`
	DestinationPort      *uint32   `json:"destination_port,omitempty"`
	Protocol             string    `json:"protocol"`
	Verdict              string    `json:"verdict"`
	TrafficDirection     string    `json:"traffic_direction"`
	SourceNamespace      string    `json:"source_namespace,omitempty"`
	SourcePod            string    `json:"source_pod,omitempty"`
	DestinationNamespace string    `json:"destination_namespace,omitempty"`
	DestinationPod       string    `json:"destination_pod,omitempty"`
	NodeName             string    `json:"node_name,omitempty"`
}

// FromHubbleFlow converts a Cilium Hubble flow into a normalized event.
func FromHubbleFlow(f *flowpb.Flow, responseNodeName string) FlowEvent {
	event := FlowEvent{
		UUID:             f.GetUuid(),
		Protocol:         "UNKNOWN",
		Verdict:          f.GetVerdict().String(),
		TrafficDirection: f.GetTrafficDirection().String(),
		NodeName:         responseNodeName,
	}

	if event.NodeName == "" {
		event.NodeName = f.GetNodeName()
	}

	if timestamp := f.GetTime(); timestamp != nil {
		event.Timestamp = timestamp.AsTime().UTC()
	}

	if ip := f.GetIP(); ip != nil {
		event.SourceIP = ip.GetSource()
		event.DestinationIP = ip.GetDestination()
	}

	source := f.GetSource()
	if source != nil {
		event.SourceNamespace = source.GetNamespace()
		event.SourcePod = source.GetPodName()
	}

	destination := f.GetDestination()
	if destination != nil {
		event.DestinationNamespace = destination.GetNamespace()
		event.DestinationPod = destination.GetPodName()
	}

	if layer4 := f.GetL4(); layer4 != nil {
		switch {
		case layer4.GetTCP() != nil:
			event.Protocol = "TCP"
			sourcePort := layer4.GetTCP().GetSourcePort()
			destinationPort := layer4.GetTCP().GetDestinationPort()
			event.SourcePort = &sourcePort
			event.DestinationPort = &destinationPort

		case layer4.GetUDP() != nil:
			event.Protocol = "UDP"
			sourcePort := layer4.GetUDP().GetSourcePort()
			destinationPort := layer4.GetUDP().GetDestinationPort()
			event.SourcePort = &sourcePort
			event.DestinationPort = &destinationPort

		case layer4.GetICMPv4() != nil:
			event.Protocol = "ICMPv4"

		case layer4.GetICMPv6() != nil:
			event.Protocol = "ICMPv6"

		case layer4.GetSCTP() != nil:
			event.Protocol = "SCTP"

		case layer4.GetVRRP() != nil:
			event.Protocol = "VRRP"

		case layer4.GetIGMP() != nil:
			event.Protocol = "IGMP"
		}
	}

	return event
}
