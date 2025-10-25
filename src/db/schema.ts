import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core"
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import z from "zod/v4";

export const users = sqliteTable('users', {
  id: integer().primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull(),
  createAt: integer('createAt',{mode: 'timestamp'}),
  updateAt: integer('updateAt',{mode: 'timestamp'})
});

export const insertUserSchema = createInsertSchema(users , {
    name:z.string().nonempty(),
    email:z.email().nonempty()
}).omit({ id: true,createAt: true,updateAt: true})

export const selectUserSchema = createSelectSchema(users,{
    id:z.coerce.number().optional(),
    name:z.optional(z.string()),
    email:z.optional(z.string()),
}).pick({
  id:true,
  name:true,
  email:true,
})

export const updateUserScheam = createSelectSchema(users,{
  id:z.coerce.number(),
  name:z.string().nonempty(),
  email:z.email().nonempty()
}).omit({ createAt: true,updateAt: true}) 

export const deleteUserScheam = createSelectSchema(users,{
  id:z.coerce.number()
}).pick({
  id:true
})


