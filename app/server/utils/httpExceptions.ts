export class AppError extends Error {
    status: number;
    detail: string;
    code?: string;

    constructor(status: number, detail: string, code?: string) {
        super(detail);
        this.status = status;
        this.detail = detail;
        this.code = code;
        this.name = "AppError";
    }
}

export const HttpError = (status: number, detail: string, code?: string) => {
    return createError({
        statusCode: status,
        statusMessage: detail,
        data: { code, message: detail },
    })
}

// база данных
export const dbException = () => HttpError(500, "Database error");

// signal
export const abortedException = () => HttpError(408, "Request cancelled");

// авторизация и токен
export const jwtException = () => HttpError(401, "Failed to validate the token", "JWT_INVALID",);
export const registrationException = () => HttpError(409, "A user with this username already exists",);
export const authException = () => HttpError(401, "Incorrect name or password");

// пользователь
export const userException = () => HttpError(404, "User not found");

//товар
export const productException = () => HttpError(404, "Product not found");
export const variantException = () => HttpError(404, "Product variant not found");

// корзина
export const cartItemException = () => HttpError(404, "Cart item not found");

// платеж
export const createPaymentException = () => HttpError(500, "Payment error")
export const checkPaymentException = () => HttpError(500, "Unable to verify payment status")