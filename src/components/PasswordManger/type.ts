// export interface PasswordItem {
//   id: string;
//   site: string;
//   username: string;
//   password: string;
// }
export interface PasswordItem {
  id: string;
  url: string; // Origin URL (e.g., https://example.com)
  site: string; // Display name (e.g., example.com)
  username: string;
  password: string;
  createdAt?: string;
}

export interface SavePasswordMessage {
  type: 'SAVE_PASSWORD';
  payload: {
    url: string;
    site: string;
    username: string;
    password: string;
  };
}

export interface PasswordDetectedMessage {
  type: 'PASSWORD_DETECTED';
  payload: {
    url: string;
    username: string;
    password: string;
  };
}
