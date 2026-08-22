CREATE TABLE `profiles` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`owner_email` text NOT NULL,
	`handle` text NOT NULL,
	`display_name` text NOT NULL,
	`bio` text DEFAULT 'Музыка — это память, которой дали голос.' NOT NULL,
	`accent` text DEFAULT 'violet' NOT NULL,
	`name_style` text DEFAULT 'classic' NOT NULL,
	`frame_style` text DEFAULT 'none' NOT NULL,
	`supporter_tier` text DEFAULT 'free' NOT NULL,
	`followers` integer DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `profiles_owner_email_unique` ON `profiles` (`owner_email`);--> statement-breakpoint
CREATE UNIQUE INDEX `profiles_handle_unique` ON `profiles` (`handle`);