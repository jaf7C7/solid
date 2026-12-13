export class User {
  constructor(db, row) {
    if (!db) {
      throw new Error('User needs a database connection');
    }
    this.db = db;
    this.id = row.id;
    this.firstName = row.firstName;
    this.lastName = row.lastName;
    this.email = row.email;
    this.avatarUrl = row.avatarUrl ?? null;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  get initials() {
    return `${this.firstName[0]}${this.lastName[0]}`.toUpperCase();
  }

  async save() {
    await this.db.update('users', this.id, {
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      avatarUrl: this.avatarUrl,
    });
  }

  async changeEmail(email) {
    this.email = email;
    await this.save();
    await this.db.insert('email_verifications', { userId: this.id, email });
  }

  async deactivate() {
    await this.db.update('users', this.id, { active: false });
  }
}
