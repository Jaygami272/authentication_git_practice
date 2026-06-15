import type { RowDataPacket, ResultSetHeader } from 'mysql2';
interface bodydata {
    firstname: string;
    lastname: string;
    email: string;
    password: string;
}
export declare class Usermodel {
    adduser: (body: bodydata) => Promise<ResultSetHeader>;
    getuser: (body: {
        email: string;
        password?: string;
    }) => Promise<RowDataPacket[]>;
    updatepassword: (body: {
        email: string;
        password: string;
    }) => Promise<ResultSetHeader>;
}
export {};
//# sourceMappingURL=usermodel.d.ts.map