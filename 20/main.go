package main

import "fmt"

// WelcomeBack builds the greeting shown on a returning user's dashboard.
func WelcomeBack(s Store, userID string) (string, error) {
	u, err := s.GetUser(userID)
	if err != nil {
		return "", fmt.Errorf("loading user %s: %w", userID, err)
	}
	name := u.FirstName
	if name == "" {
		name = "there"
	}
	return fmt.Sprintf("Welcome back, %s!", name), nil
}

func main() {
	s := newMemStore()
	s.CreateUser(User{ID: "u1", FirstName: "Grace", Email: "grace@example.com"})
	s.CreateUser(User{ID: "u2", Email: "anon@example.com"})

	for _, id := range []string{"u1", "u2", "u3"} {
		msg, err := WelcomeBack(s, id)
		fmt.Printf("%s: %q %v\n", id, msg, err)
	}
}
