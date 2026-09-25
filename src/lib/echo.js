import Echo from "laravel-echo";
import Pusher from "pusher-js";

window.Pusher = Pusher;

const echo = new Echo({
    broadcaster: "reverb",

    key: import.meta.env.VITE_REVERB_APP_KEY,

    wsHost: import.meta.env.VITE_REVERB_HOST,
    wsPort: Number(import.meta.env.VITE_REVERB_PORT ?? 8080),
    wssPort: Number(import.meta.env.VITE_REVERB_PORT ?? 8080),

    forceTLS: false,

    enabledTransports: ["ws", "wss"],

    authEndpoint: "/broadcasting/auth",

    auth: {
        headers: {
            Accept: "application/json",
        },
    },

    authorizer: (channel) => {
        return {
            authorize: async (socketId, callback) => {
                try {
                    const token = localStorage.getItem("access_token");

                    const response = await fetch("/broadcasting/auth", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Accept: "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                            socket_id: socketId,
                            channel_name: channel.name,
                        }),
                    });

                    const data = await response.json();

                    if (!response.ok) {
                        callback(true, data);
                        return;
                    }

                    callback(false, data);
                } catch (error) {
                    callback(true, error);
                }
            },
        };
    },
});

export default echo;