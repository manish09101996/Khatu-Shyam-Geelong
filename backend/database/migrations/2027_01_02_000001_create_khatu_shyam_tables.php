<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (!Schema::hasColumn('users', 'role')) {
                $table->string('role', 32)->default('staff')->after('email');
            }
            if (!Schema::hasColumn('users', 'phone')) {
                $table->string('phone', 40)->nullable()->after('role');
            }
            if (!Schema::hasColumn('users', 'is_active')) {
                $table->boolean('is_active')->default(true)->after('phone');
            }
        });

        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key', 100)->unique();
            $table->text('value')->nullable();
            $table->string('group', 50)->default('general');
            $table->timestamps();
        });

        Schema::create('home_banners', function (Blueprint $table) {
            $table->id();
            $table->string('eyebrow_en')->nullable();
            $table->string('eyebrow_hi')->nullable();
            $table->string('heading_en');
            $table->string('heading_hi')->nullable();
            $table->text('subheading_en')->nullable();
            $table->text('subheading_hi')->nullable();
            $table->string('hindi_verse')->nullable();
            $table->string('image_url');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort_order')->default(1);
            $table->timestamps();
        });

        Schema::create('page_blocks', function (Blueprint $table) {
            $table->id();
            $table->string('page_slug', 80)->index();
            $table->string('section_key', 80);
            $table->string('title_en');
            $table->string('title_hi')->nullable();
            $table->longText('body_en');
            $table->longText('body_hi')->nullable();
            $table->string('image_url')->nullable();
            $table->string('cta_label', 120)->nullable();
            $table->string('cta_url')->nullable();
            $table->timestamps();
            $table->unique(['page_slug', 'section_key']);
        });

        Schema::create('announcements', function (Blueprint $table) {
            $table->id();
            $table->string('title_en');
            $table->string('title_hi')->nullable();
            $table->text('message_en');
            $table->text('message_hi')->nullable();
            $table->string('link_url')->nullable();
            $table->string('link_label', 100)->nullable();
            $table->string('priority', 20)->default('info');
            $table->boolean('is_active')->default(true);
            $table->dateTime('starts_at')->nullable();
            $table->dateTime('ends_at')->nullable();
            $table->timestamps();
        });

        Schema::create('temple_timings', function (Blueprint $table) {
            $table->id();
            $table->string('category', 40)->index(); // opening_hours, aarti, darshan, bhajan, visitor_info
            $table->string('title_en');
            $table->string('title_hi')->nullable();
            $table->string('day_label', 120);
            $table->string('time_label', 160);
            $table->text('notes')->nullable();
            $table->boolean('is_placeholder')->default(false);
            $table->unsignedInteger('sort_order')->default(1);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('title_en');
            $table->string('title_hi')->nullable();
            $table->string('slug')->unique();
            $table->string('category', 80)->default('Festival');
            $table->date('event_date')->index();
            $table->string('start_time', 20)->default('18:00');
            $table->string('end_time', 20)->nullable();
            $table->string('timezone', 60)->default('Australia/Melbourne');
            $table->string('location')->default('Geelong, Victoria (Venue TBC)');
            $table->boolean('is_location_tbc')->default(true);
            $table->text('short_description_en');
            $table->text('short_description_hi')->nullable();
            $table->longText('description_en');
            $table->longText('description_hi')->nullable();
            $table->string('image_url')->nullable();
            $table->string('poster_url')->nullable();
            $table->boolean('registration_open')->default(true);
            $table->unsignedInteger('max_capacity')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });

        Schema::create('event_registrations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('event_id')->constrained('events')->cascadeOnDelete();
            $table->string('full_name', 150);
            $table->string('email', 190);
            $table->string('phone', 40)->nullable();
            $table->unsignedSmallInteger('attendees_count')->default(1);
            $table->text('notes')->nullable();
            $table->string('status', 30)->default('confirmed');
            $table->timestamps();
        });

        Schema::create('programs', function (Blueprint $table) {
            $table->id();
            $table->string('title_en');
            $table->string('title_hi')->nullable();
            $table->string('slug')->unique();
            $table->string('category', 80)->default('Culture');
            $table->string('schedule_label', 150)->default('Proposed — Schedule TBC');
            $table->string('audience', 120)->default('All Ages');
            $table->text('summary_en');
            $table->text('summary_hi')->nullable();
            $table->longText('description_en');
            $table->string('image_url')->nullable();
            $table->string('status', 30)->default('proposed'); // proposed, enrolling, active
            $table->unsignedInteger('sort_order')->default(1);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('gallery_items', function (Blueprint $table) {
            $table->id();
            $table->string('title_en');
            $table->string('title_hi')->nullable();
            $table->string('category', 40)->index(); // temple, deity, celebrations, bhajan, community, cultural, videos
            $table->string('media_type', 20)->default('image'); // image, youtube
            $table->string('media_url');
            $table->string('thumbnail_url')->nullable();
            $table->text('caption')->nullable();
            $table->unsignedInteger('sort_order')->default(1);
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('donations', function (Blueprint $table) {
            $table->id();
            $table->string('receipt_number', 60)->unique();
            $table->string('donor_name', 150);
            $table->string('donor_email', 190);
            $table->string('donor_phone', 40)->nullable();
            $table->decimal('amount_aud', 10, 2);
            $table->string('frequency', 20)->default('one_time'); // one_time, monthly
            $table->string('purpose', 120)->default('General Temple & Community Fund');
            $table->string('payment_provider', 30)->default('pledge'); // stripe, paypal, pledge
            $table->string('payment_status', 30)->default('pending'); // pending, paid, failed, refunded, pledged
            $table->string('transaction_ref', 190)->nullable();
            $table->text('message')->nullable();
            $table->boolean('is_anonymous')->default(false);
            $table->timestamp('receipt_sent_at')->nullable();
            $table->timestamps();
        });

        Schema::create('members', function (Blueprint $table) {
            $table->id();
            $table->string('full_name', 150);
            $table->string('email', 190);
            $table->string('phone', 40)->nullable();
            $table->string('suburb', 120)->nullable();
            $table->string('membership_type', 40)->default('individual'); // individual, family, life, patron
            $table->unsignedSmallInteger('family_count')->default(1);
            $table->text('notes')->nullable();
            $table->string('status', 30)->default('pending'); // pending, approved, declined
            $table->timestamps();
        });

        Schema::create('volunteers', function (Blueprint $table) {
            $table->id();
            $table->string('full_name', 150);
            $table->string('email', 190);
            $table->string('phone', 40)->nullable();
            $table->string('type', 30)->default('volunteer'); // volunteer, seva, sponsor
            $table->string('area_of_interest', 160)->nullable();
            $table->string('availability', 160)->nullable();
            $table->string('sponsorship_event', 190)->nullable();
            $table->text('notes')->nullable();
            $table->string('status', 30)->default('pending'); // pending, approved, contacted
            $table->timestamps();
        });

        Schema::create('contact_enquiries', function (Blueprint $table) {
            $table->id();
            $table->string('full_name', 150);
            $table->string('email', 190);
            $table->string('phone', 40)->nullable();
            $table->string('subject', 190);
            $table->longText('message');
            $table->string('status', 30)->default('new'); // new, read, replied, archived
            $table->text('admin_notes')->nullable();
            $table->timestamps();
        });

        Schema::create('newsletter_subscribers', function (Blueprint $table) {
            $table->id();
            $table->string('email', 190)->unique();
            $table->string('name', 150)->nullable();
            $table->string('status', 30)->default('active'); // active, unsubscribed
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('newsletter_subscribers');
        Schema::dropIfExists('contact_enquiries');
        Schema::dropIfExists('volunteers');
        Schema::dropIfExists('members');
        Schema::dropIfExists('donations');
        Schema::dropIfExists('gallery_items');
        Schema::dropIfExists('programs');
        Schema::dropIfExists('event_registrations');
        Schema::dropIfExists('events');
        Schema::dropIfExists('temple_timings');
        Schema::dropIfExists('announcements');
        Schema::dropIfExists('page_blocks');
        Schema::dropIfExists('home_banners');
        Schema::dropIfExists('site_settings');

        Schema::table('users', function (Blueprint $table) {
            foreach (['role', 'phone', 'is_active'] as $col) {
                if (Schema::hasColumn('users', $col)) {
                    $table->dropColumn($col);
                }
            }
        });
    }
};
