package model

import (
	"testing"
	"time"

	flowpb "github.com/cilium/cilium/api/v1/flow"
	"google.golang.org/protobuf/types/known/timestamppb"
)

func TestFromHubbleFlowTCP(t *testing.T) {
	timestamp := time.Date(2026, 12, 19, 14, 30, 0, 0, time.UTC)

	input := &flowpb.Flow{
		Uuid:             "tcp-flow-001",
		Time:             timestamppb.New(timestamp),
		Verdict:          flowpb.Verdict(1),
		TrafficDirection: flowpb.TrafficDirection(1),
		NodeName:         "netscope-worker",
		IP: &flowpb.IP{
			Source:      "10.244.1.10",
			Destination: "10.244.2.20",
		},
		L4: &flowpb.Layer4{
			Protocol: &flowpb.Layer4_TCP{
				TCP: &flowpb.TCP{
					SourcePort:      54321,
					DestinationPort: 443,
				},
			},
		},
		Source: &flowpb.Endpoint{
			Namespace: "netscope",
			PodName:   "frontend",
		},
		Destination: &flowpb.Endpoint{
			Namespace: "netscope",
			PodName:   "backend",
		},
	}

	event := FromHubbleFlow(input, "")

	if event.UUID != "tcp-flow-001" {
		t.Errorf("unexpected UUID: %s", event.UUID)
	}
	if event.Protocol != "TCP" {
		t.Errorf("expected TCP, got %s", event.Protocol)
	}
	if event.SourceIP != "10.244.1.10" || event.DestinationIP != "10.244.2.20" {
		t.Errorf("unexpected IP addresses: %s -> %s", event.SourceIP, event.DestinationIP)
	}
	if event.SourcePort == nil || *event.SourcePort != 54321 {
		t.Errorf("unexpected source port: %v", event.SourcePort)
	}
	if event.DestinationPort == nil || *event.DestinationPort != 443 {
		t.Errorf("unexpected destination port: %v", event.DestinationPort)
	}
	if event.SourcePod != "frontend" || event.DestinationPod != "backend" {
		t.Errorf("unexpected pods: %s -> %s", event.SourcePod, event.DestinationPod)
	}
	if event.NodeName != "netscope-worker" {
		t.Errorf("unexpected node: %s", event.NodeName)
	}
	if !event.Timestamp.Equal(timestamp) {
		t.Errorf("unexpected timestamp: %v", event.Timestamp)
	}
}

func TestFromHubbleFlowUDP(t *testing.T) {
	input := &flowpb.Flow{
		L4: &flowpb.Layer4{
			Protocol: &flowpb.Layer4_UDP{
				UDP: &flowpb.UDP{
					SourcePort:      53000,
					DestinationPort: 53,
				},
			},
		},
	}

	event := FromHubbleFlow(input, "netscope-worker2")

	if event.Protocol != "UDP" {
		t.Errorf("expected UDP, got %s", event.Protocol)
	}
	if event.SourcePort == nil || *event.SourcePort != 53000 {
		t.Errorf("unexpected source port: %v", event.SourcePort)
	}
	if event.DestinationPort == nil || *event.DestinationPort != 53 {
		t.Errorf("unexpected destination port: %v", event.DestinationPort)
	}
	if event.NodeName != "netscope-worker2" {
		t.Errorf("unexpected response node name: %s", event.NodeName)
	}
}

func TestFromHubbleFlowMissingFields(t *testing.T) {
	event := FromHubbleFlow(&flowpb.Flow{}, "")

	if event.Protocol != "UNKNOWN" {
		t.Errorf("expected UNKNOWN protocol, got %s", event.Protocol)
	}
	if event.SourcePort != nil || event.DestinationPort != nil {
		t.Error("expected absent ports to remain nil")
	}
	if !event.Timestamp.IsZero() {
		t.Error("expected missing timestamp to remain zero")
	}
	if event.SourceIP != "" || event.DestinationIP != "" {
		t.Error("expected missing IP addresses to remain empty")
	}
}
