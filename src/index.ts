import { Hono } from "hono";
import { db } from "./db/client";
import {
  deleteUserScheam,
  insertUserSchema,
  selectUserSchema,
  updateUserScheam,
  users,
} from "./db/schema";
// import { zValidator } from '@hono/zod-validator'
import { eq, or } from "drizzle-orm";
import {
  validator as zValidator,
  resolver,
  describeRoute,
  openAPIRouteHandler,
} from "hono-openapi";
import z from "zod/v4";
import { Scalar } from "@scalar/hono-api-reference";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.get(
  "/users",
  describeRoute({
    description: "Search Users",
    tags: ["users"],
    responses: {
      200: {
        description: "Successful response",
        content: {
          "application/json": {
            schema: resolver(z.array(selectUserSchema)),
          },
        },
      },
    },
  }),
  zValidator("query", selectUserSchema),
  async (c) => {
    const validated = await c.req.valid("query");
    const conditions = [];

    if (validated.id) {
      conditions.push(eq(users.id, validated.id));
    }
    if (validated.name) {
      conditions.push(eq(users.name, validated.name));
    }
    if (validated.email) {
      conditions.push(eq(users.email, validated.email));
    }

    const query = db.select().from(users);

    if (conditions.length > 0) {
      query.where(or(...conditions));
    }
    return c.json(await query.all());
  }
);

app.post(
  "/users",
  describeRoute({
    description: "Create Users",
    tags: ["users"],
  }),
  zValidator("json", insertUserSchema),
  async (c) => {
    const validated = await c.req.valid("json");
    const result = await db
      .insert(users)
      .values({ createAt: new Date(), updateAt: new Date(), ...validated })
      .run();
    return c.json(result);
  }
);

app.put("/users", describeRoute({
  description: "Update Users",
  tags: ["users"],
}), zValidator("json", updateUserScheam), async (c) => {
  const validated = await c.req.valid("json");
  const result = await db
    .update(users)
    .set({ updateAt: new Date(), ...validated })
    .where(eq(users.id, validated.id))
    .run();
  return c.json(result);
});

app.delete("/users/:id", describeRoute({
  description: "Delete Users",
  tags: ["users"],
}), zValidator("param", deleteUserScheam), async (c) => {
  const validated = await c.req.valid("param");
  const result = await db.delete(users).where(eq(users.id, validated.id)).run();
  return c.json(result);
});

app.get(
  "/openapi.json",
  openAPIRouteHandler(app, {
    documentation: {
      info: {
        title: "Hono",
        version: "1.0.0",
        description: "API for greeting users",
      },
    },
  })
);

app.get("/scalar", Scalar({ url: "/openapi.json" }));

export default app;
