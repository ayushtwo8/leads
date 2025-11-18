import mongoose, { Document } from 'mongoose';
export interface IClient extends Document {
    name: string;
    description: string;
    designation: string;
    image: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const _default: mongoose.Model<IClient, {}, {}, {}, mongoose.Document<unknown, {}, IClient, {}, {}> & IClient & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=Client.d.ts.map