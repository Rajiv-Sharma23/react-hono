import { db, pool } from "../server/src/db/db";
import * as schema from "../server/src/db/schema";
import { seed } from "drizzle-seed";

const seedDB = async () => {
  await seed(db, schema).refine((funcs) => ({
    users: {
      columns: {},
      count: 10,
      with: {
        todos: 10,
      },
    },

    todos: {
      columns: {
        title: funcs.valuesFromArray({
          values: ["Buy groceries", "Clean the house", "Finish project"],
        }),
        description: funcs.valuesFromArray({
          values: [
            "Milk, Bread, Eggs, Cheese",
            "Vacuum the living room",
            "Submit project proposal",
            undefined,
          ],
        }),
      },
    },
  }));
};

seedDB()
  .then(() => {
    console.log("Database seeded successfully");
    pool.end();
  })
  .catch((err) => {
    console.error(`Failed to seed database: \n ${err}`);
    return pool.end();
  });
