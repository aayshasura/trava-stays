import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),

  properties: router({
    list: publicProcedure.query(async () => {
      // TODO: Implement getAllProperties with proper joins
      return [];
    }),
    getBySlug: publicProcedure.input((val: unknown) => {
      if (typeof val === "string") return val;
      throw new Error("Slug must be a string");
    }).query(async ({ input }) => {
      // TODO: Implement getPropertyBySlug with images and reviews
      return null;
    }),
  }),

  reviews: router({
    getByProperty: publicProcedure.input((val: unknown) => {
      if (typeof val === "number") return val;
      throw new Error("Property ID must be a number");
    }).query(async ({ input }) => {
      // TODO: Implement getPropertyReviews
      return [];
    }),
  }),
});

export type AppRouter = typeof appRouter;
