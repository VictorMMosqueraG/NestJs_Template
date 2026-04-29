import { HydratedDocument } from 'mongoose';
export type UserDocument = HydratedDocument<UserModel>;
export declare class UserModel {
    name: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const UserSchema: import("mongoose").Schema<UserModel, import("mongoose").Model<UserModel, any, any, any, any, any, UserModel>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, UserModel, import("mongoose").Document<unknown, {}, UserModel, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<UserModel & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, UserModel, import("mongoose").Document<unknown, {}, UserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserModel & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    email?: import("mongoose").SchemaDefinitionProperty<string, UserModel, import("mongoose").Document<unknown, {}, UserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserModel & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    createdAt?: import("mongoose").SchemaDefinitionProperty<Date, UserModel, import("mongoose").Document<unknown, {}, UserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserModel & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    updatedAt?: import("mongoose").SchemaDefinitionProperty<Date, UserModel, import("mongoose").Document<unknown, {}, UserModel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<UserModel & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, UserModel>;
