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
export const dbException = () => HttpError(500, "Ошибка БД");

// signal
export const abortedException = () => HttpError(408, "Запрос отменен");

// авторизация и токен
export const jwtException = () => HttpError(401, "Не удалось валидировать токен", "JWT_INVALID",);
export const registrationException = () => HttpError(409, "Пользователь с таким логином уже существует",);
export const authException = () => HttpError(401, "Неверное имя или пароль");

// пользователь
export const userException = () => HttpError(404, "Пользователь не найден");

//товар
export const productException = () => HttpError(404, "Товар не найден");
export const variantException = () => HttpError(404, "Вариант товара не найден");

// корзина
export const cartItemException = () => HttpError(404, "Элемент корзины не найден");