export interface LoginSolicitud{
    email: string;
    password: string;
}
export interface LoginRespuesta{
    token: string;
    user: {
        id: number;
        email: string;
        name: string;
    }
}
