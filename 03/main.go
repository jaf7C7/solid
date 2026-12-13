package main

import (
	"fmt"
	"time"
)

type Subscription struct {
	Email      string
	Plan       string
	StartedAt  time.Time
	TrialDays  int
	CardOnFile bool
}

func (s Subscription) trialEnds() time.Time {
	return s.StartedAt.AddDate(0, 0, s.TrialDays)
}

// TrialDaysLeft returns the number of whole days left in the trial, or 0.
func (s Subscription) TrialDaysLeft() int {
	left := time.Until(s.trialEnds())
	if left <= 0 {
		return 0
	}
	return int(left.Hours() / 24)
}

type Action string

const (
	NoAction      Action = "none"
	SendReminder  Action = "send trial reminder"
	ChargeCard    Action = "charge card"
	SuspendAccess Action = "suspend access"
)

// NextAction decides what billing should do with a subscription today.
func NextAction(s Subscription) Action {
	if time.Now().Before(s.trialEnds()) {
		if s.TrialDaysLeft() <= 3 && !s.CardOnFile {
			return SendReminder
		}
		return NoAction
	}
	if s.CardOnFile {
		return ChargeCard
	}
	return SuspendAccess
}

func main() {
	subs := []Subscription{
		{Email: "a@example.com", Plan: "pro", StartedAt: time.Now().AddDate(0, 0, -2), TrialDays: 14},
		{Email: "b@example.com", Plan: "pro", StartedAt: time.Now().AddDate(0, 0, -12), TrialDays: 14},
		{Email: "c@example.com", Plan: "team", StartedAt: time.Now().AddDate(0, 0, -20), TrialDays: 14, CardOnFile: true},
		{Email: "d@example.com", Plan: "team", StartedAt: time.Now().AddDate(0, 0, -30), TrialDays: 14},
	}
	for _, s := range subs {
		fmt.Printf("%-14s days left=%2d  action=%s\n", s.Email, s.TrialDaysLeft(), NextAction(s))
	}
}
