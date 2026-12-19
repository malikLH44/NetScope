package main

import (
	"context"
	"encoding/json"
	"log"
	"log/slog"
	"os"
	"os/signal"
	"syscall"

	"github.com/malikLH44/NetScope/collector/internal/hubble"
	"github.com/malikLH44/NetScope/collector/internal/model"
)

func main() {
	address := os.Getenv("HUBBLE_RELAY_ADDRESS")
	if address == "" {
		address = "127.0.0.1:4245"
	}

	ctx, stop := signal.NotifyContext(
		context.Background(),
		os.Interrupt,
		syscall.SIGTERM,
	)
	defer stop()

	collector := hubble.NewClient(address)

	slog.Info("Starting NetScope Go Collector", "hubble_relay", address)

	err := collector.Run(ctx, func(event model.FlowEvent) {
		data, marshalErr := json.Marshal(event)
		if marshalErr != nil {
			log.Printf("Failed to serialize flow: %v", marshalErr)
			return
		}

		log.Println(string(data))
	})

	if err != nil {
		slog.Error("Collector stopped with an error", "error", err)
		os.Exit(1)
	}

	slog.Info("NetScope Go Collector stopped")
}
