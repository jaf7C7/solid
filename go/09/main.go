package main

import (
	"fmt"
	"io"
	"os"
)

type UserRegistered struct {
	Email string
}

type OrderPlaced struct {
	OrderID    string
	Email      string
	TotalPence int
}

type PaymentFailed struct {
	OrderID string
	Email   string
	Reason  string
}

type Dispatcher struct {
	out   io.Writer
	audit []string
}

func (d *Dispatcher) Dispatch(event any) error {
	switch e := event.(type) {
	case UserRegistered:
		fmt.Fprintf(d.out, "email %s: welcome aboard\n", e.Email)
		d.audit = append(d.audit, "user registered: "+e.Email)
	case OrderPlaced:
		fmt.Fprintf(d.out, "email %s: order %s confirmed (£%.2f)\n", e.Email, e.OrderID, float64(e.TotalPence)/100)
		fmt.Fprintf(d.out, "warehouse: pick order %s\n", e.OrderID)
		d.audit = append(d.audit, "order placed: "+e.OrderID)
	case PaymentFailed:
		fmt.Fprintf(d.out, "email %s: payment for %s failed: %s\n", e.Email, e.OrderID, e.Reason)
		fmt.Fprintf(d.out, "warehouse: hold order %s\n", e.OrderID)
		d.audit = append(d.audit, "payment failed: "+e.OrderID)
	default:
		return fmt.Errorf("no handler for event %T", event)
	}
	return nil
}

type OrderRefunded struct {
	OrderID string
}

func main() {
	d := &Dispatcher{out: os.Stdout}
	events := []any{
		UserRegistered{Email: "kim@example.com"},
		OrderPlaced{OrderID: "o-1", Email: "kim@example.com", TotalPence: 2599},
		PaymentFailed{OrderID: "o-1", Email: "kim@example.com", Reason: "card expired"},
		OrderRefunded{OrderID: "o-1"},
	}
	for _, e := range events {
		if err := d.Dispatch(e); err != nil {
			fmt.Println("error:", err)
		}
	}
	fmt.Println("audit:", d.audit)
}
