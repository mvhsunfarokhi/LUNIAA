import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateContactDto } from "./dto/create-contact.dto";
import { ContactMessage, ContactMessageDocument } from "./contact.schema";

@Injectable()
export class ContactService {
  constructor(@InjectModel(ContactMessage.name) private readonly contactModel: Model<ContactMessageDocument>) {}

  async create(dto: CreateContactDto) {
    const message = await this.contactModel.create(dto);
    return { id: message._id.toString(), message: "پیام شما با موفقیت ثبت شد." };
  }
}
