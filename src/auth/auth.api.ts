type LoginPayload = {
  username: string;
  password: string;
};

type LoginResponse = {
  data: {
    token: string;
  };
};

export async function loginApi(payload: LoginPayload): Promise<string> {
  const res = await fetch(
    "https://samad-crm-back.darkube.app/api/v2/auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  if (!res.ok) {
    throw new Error("Invalid username or password");
  }

  const json: LoginResponse = await res.json();
  return json.data.token;
}
