package main

import (
	"errors"
	"fmt"
	"net/smtp"
	"strings"
)

type SMTPMailer struct {
	addr string
	from string
}

func (m *SMTPMailer) Send(to, subject, body string) error {
	msg := fmt.Sprintf("From: %s\r\nTo: %s\r\nSubject: %s\r\n\r\n%s", m.from, to, subject, body)
	return smtp.SendMail(m.addr, nil, m.from, []string{to}, []byte(msg))
}

type SignupService struct {
	mailer *SMTPMailer
	users  map[string]bool
}

func NewSignupService() *SignupService {
	return &SignupService{
		mailer: &SMTPMailer{addr: "localhost:2525", from: "welcome@example.com"},
		users:  make(map[string]bool),
	}
}

// Register signs up a new user and sends them a welcome email.
func (s *SignupService) Register(email string) error {
	email = strings.ToLower(strings.TrimSpace(email))
	if !strings.Contains(email, "@") {
		return errors.New("invalid email address")
	}
	if s.users[email] {
		return errors.New("already registered")
	}
	s.users[email] = true

	body := "Thanks for signing up! Your account is ready."
	if err := s.mailer.Send(email, "Welcome", body); err != nil {
		return fmt.Errorf("sending welcome email: %w", err)
	}
	return nil
}

func main() {
	svc := NewSignupService()
	for _, email := range []string{"new@example.com", "NEW@example.com", "not-an-email"} {
		fmt.Printf("%-16s -> %v\n", email, svc.Register(email))
	}
}
