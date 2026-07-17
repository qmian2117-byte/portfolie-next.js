import "dotenv/config";
import { PrismaClient } from "./generated/client/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { createClient } from "@supabase/supabase-js";

const connectionString = process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/portfolio?schema=public";
const cleanConnectionString = connectionString ? connectionString.split('?')[0] : connectionString;
const pool = new Pool({
  connectionString: cleanConnectionString,
  ssl: connectionString.includes("localhost") ? false : { rejectUnauthorized: false }
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding started...");

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const adminEmail = process.env.ADMIN_EMAIL || "qmian2117@gmail.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "super-secret-admin-password";

  if (
    !supabaseUrl ||
    !supabaseServiceKey ||
    supabaseUrl.includes("placeholder") ||
    supabaseServiceKey.includes("placeholder")
  ) {
    console.warn(
      "WARNING: Supabase URL or Service Role key is missing or is set to placeholder in .env. Skipping Supabase Auth seeding."
    );
  } else {
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    console.log(`Checking/Creating Admin User in Supabase Auth: ${adminEmail}`);

    try {
      const { data: usersData, error: listError } = await supabaseAdmin.auth.admin.listUsers();
      if (listError) {
        console.warn("Could not list users, attempting user creation directly...");
      }

      const existingUser = usersData?.users.find((u) => u.email === adminEmail);

      if (!existingUser) {
        const { data: newUser, error: createError } = await supabaseAdmin.auth.admin.createUser({
          email: adminEmail,
          password: adminPassword,
          email_confirm: true,
        });

        if (createError) {
          console.error("Error creating admin user in Supabase:", createError.message);
        } else {
          console.log("Admin user created successfully in Supabase Auth:", newUser.user?.id);
        }
      } else {
        console.log("Admin user already exists in Supabase Auth. Updating password to match ADMIN_PASSWORD...");
        const { data: updatedUser, error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
          existingUser.id,
          { password: adminPassword }
        );
        if (updateError) {
          console.error("Error updating admin user password in Supabase:", updateError.message);
        } else {
          console.log("Admin user password updated successfully in Supabase Auth.");
        }
      }
    } catch (err) {
      console.error("Failed to seed Supabase auth user:", err);
    }
  }

  // Seed sample contact messages
  console.log("Seeding sample contact messages in database...");
  try {
    await prisma.contactMessage.createMany({
      data: [
        {
          name: "John Doe",
          email: "john@example.com",
          subject: "Website redesign project",
          message: "Hi Abdul, I saw your portfolio and loved your work. We are looking for a full stack web developer to redesign our business website. Are you available for freelance work?",
          status: "UNREAD",
          ipAddress: "127.0.0.1",
        },
        {
          name: "Jane Smith",
          email: "jane@company.com",
          subject: "Job interview invitation",
          message: "Dear Abdul Qadeer,\n\nWe have reviewed your application for the Junior Software Engineer position at our firm. We would like to invite you for a virtual interview this week. Please let us know your availability.",
          status: "READ",
          ipAddress: "192.168.1.1",
        },
        {
          name: "Spam Bot",
          email: "spambot@marketing.com",
          subject: "Buy backlinks today",
          message: "Boost search engine rankings with high quality SEO back links. Limited offer!",
          status: "ARCHIVED",
          ipAddress: "203.0.113.1",
        },
      ],
      skipDuplicates: true,
    });
    console.log("Contact messages seeded successfully.");
  } catch (err) {
    console.error("Failed to seed database contact messages. Ensure DATABASE_URL is valid.", err);
  }

  console.log("Seeding script execution completed.");
}

main()
  .catch((e) => {
    console.error("Error in seeding script:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
