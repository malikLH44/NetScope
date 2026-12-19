package hubble

import (
	"context"
	"errors"
	"io"
	"log/slog"

	"github.com/cilium/cilium/api/v1/observer"
	"github.com/malikLH44/NetScope/collector/internal/model"
	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"
)

// Client receives network flows from Hubble Relay.
type Client struct {
	address string
}

// NewClient creates a Hubble client.
func NewClient(address string) *Client {
	return &Client{address: address}
}

// Run connects to Hubble Relay and streams network flows until cancellation.
func (c *Client) Run(
	ctx context.Context,
	onFlow func(model.FlowEvent),
) error {
	conn, err := grpc.NewClient(
		c.address,
		grpc.WithTransportCredentials(insecure.NewCredentials()),
	)
	if err != nil {
		return err
	}
	defer conn.Close()

	client := observer.NewObserverClient(conn)

	stream, err := client.GetFlows(ctx, &observer.GetFlowsRequest{
		Follow: true,
	})
	if err != nil {
		return err
	}

	slog.Info("Connected to Hubble Relay", "address", c.address)

	for {
		response, err := stream.Recv()

		if errors.Is(err, io.EOF) {
			return nil
		}
		if err != nil {
			if ctx.Err() != nil {
				return nil
			}
			return err
		}

		if lost := response.GetLostEvents(); lost != nil {
			slog.Warn("Hubble reported lost events")
			continue
		}

		if flow := response.GetFlow(); flow != nil {
			event := model.FromHubbleFlow(flow, response.GetNodeName())
			onFlow(event)
		}
	}
}
