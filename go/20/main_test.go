package main

import "testing"

type fakeStore struct {
	users map[string]User
}

func (f *fakeStore) GetUser(id string) (User, error) {
	u, ok := f.users[id]
	if !ok {
		return User{}, ErrNotFound
	}
	return u, nil
}

func (f *fakeStore) ListUsers() ([]User, error)                { panic("not implemented") }
func (f *fakeStore) CreateUser(u User) error                   { panic("not implemented") }
func (f *fakeStore) UpdateUser(u User) error                   { panic("not implemented") }
func (f *fakeStore) DeleteUser(id string) error                { panic("not implemented") }
func (f *fakeStore) ListOrders(userID string) ([]Order, error) { panic("not implemented") }
func (f *fakeStore) CreateOrder(o Order) error                 { panic("not implemented") }
func (f *fakeStore) CancelOrder(id string) error               { panic("not implemented") }
func (f *fakeStore) Backup(path string) error                  { panic("not implemented") }
func (f *fakeStore) Migrate() error                            { panic("not implemented") }

func TestWelcomeBack(t *testing.T) {
	s := &fakeStore{users: map[string]User{
		"u1": {ID: "u1", FirstName: "Grace"},
		"u2": {ID: "u2"},
	}}

	tests := []struct {
		id, want string
		wantErr  bool
	}{
		{"u1", "Welcome back, Grace!", false},
		{"u2", "Welcome back, there!", false},
		{"u3", "", true},
	}
	for _, tt := range tests {
		got, err := WelcomeBack(s, tt.id)
		if (err != nil) != tt.wantErr || got != tt.want {
			t.Errorf("WelcomeBack(%q) = %q, %v; want %q, err=%v", tt.id, got, err, tt.want, tt.wantErr)
		}
	}
}
