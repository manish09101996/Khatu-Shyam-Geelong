<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\NotificationMail;
use App\Models\Announcement;
use App\Models\ContactEnquiry;
use App\Models\Donation;
use App\Models\Event;
use App\Models\EventRegistration;
use App\Models\GalleryItem;
use App\Models\HomeBanner;
use App\Models\Member;
use App\Models\NewsletterSubscriber;
use App\Models\PageBlock;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Models\TempleTiming;
use App\Models\User;
use App\Models\Volunteer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminController extends Controller
{
    public function stats(): JsonResponse
    {
        return response()->json([
            'data' => [
                'total_donations_aud' => (float) Donation::query()->where('payment_status', 'paid')->sum('amount_aud'),
                'paid_donations_count' => Donation::query()->where('payment_status', 'paid')->count(),
                'pending_donations_count' => Donation::query()->whereIn('payment_status', ['pending', 'pledged'])->count(),
                'upcoming_events_count' => Event::query()->where('event_date', '>=', now('Australia/Melbourne')->toDateString())->count(),
                'event_registrations_count' => EventRegistration::query()->count(),
                'members_count' => Member::query()->count(),
                'volunteers_count' => Volunteer::query()->count(),
                'enquiries_count' => ContactEnquiry::query()->count(),
                'unread_enquiries_count' => ContactEnquiry::query()->where('status', 'new')->count(),
                'subscribers_count' => NewsletterSubscriber::query()->where('status', 'active')->count(),
                'gallery_count' => GalleryItem::query()->count(),
                'programs_count' => Program::query()->count(),
            ],
        ]);
    }

    // ---------- Settings & SEO ----------
    public function getSettings(): JsonResponse
    {
        return response()->json(['data' => SiteSetting::getMap()]);
    }

    public function updateSettings(Request $request): JsonResponse
    {
        $items = $request->validate(['settings' => 'required|array'])['settings'];
        foreach ($items as $key => $value) {
            if (!is_string($key)) continue;
            $group = match (true) {
                str_starts_with($key, 'social_') => 'social',
                str_starts_with($key, 'seo_'), in_array($key, ['ga_measurement_id', 'gsc_verification']) => 'seo',
                in_array($key, ['address', 'address_verified', 'phone', 'whatsapp', 'email', 'google_maps_embed_url', 'suburb']) => 'contact',
                in_array($key, ['tax_deductible_status', 'donation_notice']) => 'donations',
                default => 'general',
            };
            SiteSetting::setValue($key, $value, $group);
        }
        return response()->json(['message' => 'Settings updated.', 'data' => SiteSetting::getMap()]);
    }

    // ---------- Banners ----------
    public function listBanners(): JsonResponse
    {
        return response()->json(['data' => HomeBanner::query()->orderBy('sort_order')->get()]);
    }

    public function saveBanner(Request $request, ?int $id = null): JsonResponse
    {
        $data = $request->validate([
            'eyebrow_en' => 'nullable|string|max:255',
            'eyebrow_hi' => 'nullable|string|max:255',
            'heading_en' => 'required|string|max:255',
            'heading_hi' => 'nullable|string|max:255',
            'subheading_en' => 'nullable|string|max:1000',
            'subheading_hi' => 'nullable|string|max:1000',
            'hindi_verse' => 'nullable|string|max:255',
            'image_url' => 'required|string|max:500',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:1',
        ]);
        $banner = $id ? tap(HomeBanner::query()->findOrFail($id))->update($data) : HomeBanner::query()->create($data);
        return response()->json(['data' => $banner]);
    }

    public function deleteBanner(int $id): JsonResponse
    {
        HomeBanner::query()->findOrFail($id)->delete();
        return response()->json(['message' => 'Banner deleted.']);
    }

    // ---------- Page Blocks ----------
    public function listPageBlocks(): JsonResponse
    {
        return response()->json(['data' => PageBlock::query()->orderBy('page_slug')->get()]);
    }

    public function savePageBlock(Request $request, ?int $id = null): JsonResponse
    {
        $data = $request->validate([
            'page_slug' => 'required|string|max:80',
            'section_key' => 'required|string|max:80',
            'title_en' => 'required|string|max:255',
            'title_hi' => 'nullable|string|max:255',
            'body_en' => 'required|string',
            'body_hi' => 'nullable|string',
            'image_url' => 'nullable|string|max:500',
            'cta_label' => 'nullable|string|max:120',
            'cta_url' => 'nullable|string|max:255',
        ]);
        $block = $id
            ? tap(PageBlock::query()->findOrFail($id))->update($data)
            : PageBlock::query()->updateOrCreate(['page_slug' => $data['page_slug'], 'section_key' => $data['section_key']], $data);
        return response()->json(['data' => $block]);
    }

    // ---------- Announcements ----------
    public function listAnnouncements(): JsonResponse
    {
        return response()->json(['data' => Announcement::query()->latest()->get()]);
    }

    public function saveAnnouncement(Request $request, ?int $id = null): JsonResponse
    {
        $data = $request->validate([
            'title_en' => 'required|string|max:255',
            'title_hi' => 'nullable|string|max:255',
            'message_en' => 'required|string|max:1500',
            'message_hi' => 'nullable|string|max:1500',
            'link_url' => 'nullable|string|max:255',
            'link_label' => 'nullable|string|max:100',
            'priority' => 'in:info,important,urgent',
            'is_active' => 'boolean',
        ]);
        $item = $id ? tap(Announcement::query()->findOrFail($id))->update($data) : Announcement::query()->create($data);
        return response()->json(['data' => $item]);
    }

    public function deleteAnnouncement(int $id): JsonResponse
    {
        Announcement::query()->findOrFail($id)->delete();
        return response()->json(['message' => 'Announcement deleted.']);
    }

    // ---------- Temple Timings ----------
    public function listTimings(): JsonResponse
    {
        return response()->json(['data' => TempleTiming::query()->orderBy('sort_order')->get()]);
    }

    public function saveTiming(Request $request, ?int $id = null): JsonResponse
    {
        $data = $request->validate([
            'category' => 'required|in:opening_hours,aarti,darshan,bhajan,visitor_info',
            'title_en' => 'required|string|max:255',
            'title_hi' => 'nullable|string|max:255',
            'day_label' => 'required|string|max:120',
            'time_label' => 'required|string|max:160',
            'notes' => 'nullable|string|max:1000',
            'is_placeholder' => 'boolean',
            'sort_order' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);
        $item = $id ? tap(TempleTiming::query()->findOrFail($id))->update($data) : TempleTiming::query()->create($data);
        return response()->json(['data' => $item]);
    }

    public function deleteTiming(int $id): JsonResponse
    {
        TempleTiming::query()->findOrFail($id)->delete();
        return response()->json(['message' => 'Timing deleted.']);
    }

    // ---------- Events ----------
    public function listEvents(): JsonResponse
    {
        return response()->json([
            'data' => Event::query()->withCount('registrations')->orderBy('event_date')->get(),
        ]);
    }

    public function saveEvent(Request $request, ?int $id = null): JsonResponse
    {
        $data = $request->validate([
            'title_en' => 'required|string|max:255',
            'title_hi' => 'nullable|string|max:255',
            'category' => 'required|string|max:80',
            'event_date' => 'required|date',
            'start_time' => 'required|string|max:20',
            'end_time' => 'nullable|string|max:20',
            'timezone' => 'nullable|string|max:60',
            'location' => 'required|string|max:255',
            'is_location_tbc' => 'boolean',
            'short_description_en' => 'required|string|max:1000',
            'short_description_hi' => 'nullable|string|max:1000',
            'description_en' => 'required|string',
            'description_hi' => 'nullable|string',
            'image_url' => 'nullable|string|max:500',
            'poster_url' => 'nullable|string|max:500',
            'registration_open' => 'boolean',
            'max_capacity' => 'nullable|integer|min:1',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
        ]);
        $data['timezone'] = $data['timezone'] ?? 'Australia/Melbourne';
        if ($id) {
            $event = Event::query()->findOrFail($id);
            $event->update($data);
        } else {
            $baseSlug = Str::slug($data['title_en']);
            $slug = $baseSlug;
            $i = 1;
            while (Event::query()->where('slug', $slug)->exists()) {
                $slug = $baseSlug . '-' . $i++;
            }
            $data['slug'] = $slug;
            $event = Event::query()->create($data);
        }
        return response()->json(['data' => $event]);
    }

    public function deleteEvent(int $id): JsonResponse
    {
        Event::query()->findOrFail($id)->delete();
        return response()->json(['message' => 'Event deleted.']);
    }

    public function listRegistrations(): JsonResponse
    {
        return response()->json([
            'data' => EventRegistration::query()->with('event:id,title_en,event_date')->latest()->get(),
        ]);
    }

    // ---------- Cultural & Educational Programs ----------
    public function listPrograms(): JsonResponse
    {
        return response()->json(['data' => Program::query()->orderBy('sort_order')->get()]);
    }

    public function saveProgram(Request $request, ?int $id = null): JsonResponse
    {
        $data = $request->validate([
            'title_en' => 'required|string|max:255',
            'title_hi' => 'nullable|string|max:255',
            'category' => 'required|string|max:80',
            'schedule_label' => 'required|string|max:150',
            'audience' => 'required|string|max:120',
            'summary_en' => 'required|string|max:1000',
            'summary_hi' => 'nullable|string|max:1000',
            'description_en' => 'required|string',
            'image_url' => 'nullable|string|max:500',
            'status' => 'in:proposed,enrolling,active',
            'sort_order' => 'integer|min:0',
            'is_active' => 'boolean',
        ]);
        if ($id) {
            $prog = Program::query()->findOrFail($id);
            $prog->update($data);
        } else {
            $data['slug'] = Str::slug($data['title_en']) . '-' . Str::random(4);
            $prog = Program::query()->create($data);
        }
        return response()->json(['data' => $prog]);
    }

    public function deleteProgram(int $id): JsonResponse
    {
        Program::query()->findOrFail($id)->delete();
        return response()->json(['message' => 'Program deleted.']);
    }

    // ---------- Gallery ----------
    public function listGallery(): JsonResponse
    {
        return response()->json(['data' => GalleryItem::query()->orderBy('sort_order')->latest()->get()]);
    }

    public function saveGallery(Request $request, ?int $id = null): JsonResponse
    {
        $data = $request->validate([
            'title_en' => 'required|string|max:255',
            'title_hi' => 'nullable|string|max:255',
            'category' => 'required|in:temple,deity,celebrations,bhajan,community,cultural,videos',
            'media_type' => 'required|in:image,youtube',
            'media_url' => 'required|string|max:500',
            'thumbnail_url' => 'nullable|string|max:500',
            'caption' => 'nullable|string|max:1000',
            'sort_order' => 'integer|min:0',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
        ]);
        $item = $id ? tap(GalleryItem::query()->findOrFail($id))->update($data) : GalleryItem::query()->create($data);
        return response()->json(['data' => $item]);
    }

    public function deleteGallery(int $id): JsonResponse
    {
        GalleryItem::query()->findOrFail($id)->delete();
        return response()->json(['message' => 'Gallery item deleted.']);
    }

    public function uploadMedia(Request $request): JsonResponse
    {
        $request->validate([
            'file' => 'required|image|mimes:jpg,jpeg,png,webp|max:5120',
        ]);
        $path = $request->file('file')->store('uploads', 'public');
        return response()->json([
            'url' => asset('storage/' . $path),
        ]);
    }

    // ---------- Donations & CSV Export ----------
    public function listDonations(): JsonResponse
    {
        return response()->json(['data' => Donation::query()->latest()->get()]);
    }

    public function updateDonationStatus(Request $request, int $id): JsonResponse
    {
        $data = $request->validate([
            'payment_status' => 'required|in:pending,paid,failed,refunded,pledged',
            'transaction_ref' => 'nullable|string|max:190',
        ]);
        $donation = Donation::query()->findOrFail($id);
        $donation->update($data);
        return response()->json(['data' => $donation]);
    }

    public function exportDonationsCsv(): StreamedResponse
    {
        $rows = Donation::query()->latest()->get();
        return response()->streamDownload(function () use ($rows) {
            $out = fopen('php://output', 'w');
            // UTF-8 BOM for Microsoft Excel
            fwrite($out, "\xEF\xBB\xBF");
            fputcsv($out, [
                'Receipt Number', 'Date (Melbourne)', 'Donor Name', 'Email', 'Phone',
                'Amount (AUD)', 'Frequency', 'Purpose', 'Provider', 'Status', 'Transaction Ref', 'Anonymous'
            ]);
            foreach ($rows as $row) {
                fputcsv($out, [
                    $row->receipt_number,
                    $row->created_at->timezone('Australia/Melbourne')->format('Y-m-d H:i'),
                    $row->donor_name,
                    $row->donor_email,
                    $row->donor_phone,
                    number_format($row->amount_aud, 2, '.', ''),
                    $row->frequency,
                    $row->purpose,
                    $row->payment_provider,
                    $row->payment_status,
                    $row->transaction_ref,
                    $row->is_anonymous ? 'Yes' : 'No',
                ]);
            }
            fclose($out);
        }, 'khatu-shyam-geelong-donations-' . now('Australia/Melbourne')->format('Y-m-d') . '.csv', [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    // ---------- Members, Volunteers, Enquiries, Newsletter ----------
    public function listMembers(): JsonResponse
    {
        return response()->json(['data' => Member::query()->latest()->get()]);
    }

    public function updateMemberStatus(Request $request, int $id): JsonResponse
    {
        $data = $request->validate(['status' => 'required|in:pending,approved,declined']);
        $member = Member::query()->findOrFail($id);
        $member->update($data);
        return response()->json(['data' => $member]);
    }

    public function listVolunteers(): JsonResponse
    {
        return response()->json(['data' => Volunteer::query()->latest()->get()]);
    }

    public function updateVolunteerStatus(Request $request, int $id): JsonResponse
    {
        $data = $request->validate(['status' => 'required|in:pending,approved,contacted']);
        $vol = Volunteer::query()->findOrFail($id);
        $vol->update($data);
        return response()->json(['data' => $vol]);
    }

    public function listEnquiries(): JsonResponse
    {
        return response()->json(['data' => ContactEnquiry::query()->latest()->get()]);
    }

    public function updateEnquiry(Request $request, int $id): JsonResponse
    {
        $data = $request->validate([
            'status' => 'required|in:new,read,replied,archived',
            'admin_notes' => 'nullable|string|max:2000',
        ]);
        $enq = ContactEnquiry::query()->findOrFail($id);
        $enq->update($data);
        return response()->json(['data' => $enq]);
    }

    public function listSubscribers(): JsonResponse
    {
        return response()->json(['data' => NewsletterSubscriber::query()->latest()->get()]);
    }

    // ---------- Email Broadcast ----------
    public function sendEmail(Request $request): JsonResponse
    {
        $data = $request->validate([
            'audience' => 'required|in:custom,subscribers,members',
            'custom_email' => 'nullable|email',
            'subject' => 'required|string|max:190',
            'message' => 'required|string|max:5000',
        ]);

        $recipients = match ($data['audience']) {
            'subscribers' => NewsletterSubscriber::query()->where('status', 'active')->pluck('email')->toArray(),
            'members' => Member::query()->where('status', 'approved')->pluck('email')->unique()->toArray(),
            default => array_filter([$data['custom_email'] ?? null]),
        };

        $sent = 0;
        foreach ($recipients as $email) {
            try {
                Mail::to($email)->send(new NotificationMail($data['subject'], $data['subject'], $data['message']));
                $sent++;
            } catch (\Throwable $e) {
                Log::warning("Broadcast mail failed for {$email}: " . $e->getMessage());
            }
        }

        return response()->json([
            'message' => "Notification processed for {$sent} of " . count($recipients) . " recipient(s). (Configure SMTP in .env for live delivery.)",
            'queued_count' => count($recipients),
            'sent_count' => $sent,
        ]);
    }

    // ---------- Users & Roles (super_admin/admin only) ----------
    public function listUsers(): JsonResponse
    {
        return response()->json([
            'data' => User::query()->select(['id', 'name', 'email', 'role', 'phone', 'is_active', 'created_at'])->get(),
        ]);
    }

    public function createUser(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => 'required|string|max:150',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'role' => 'required|in:admin,staff,editor',
            'phone' => 'nullable|string|max:40',
        ]);
        $data['password'] = Hash::make($data['password']);
        $data['is_active'] = true;
        $user = User::query()->create($data);
        return response()->json(['data' => $user->only(['id', 'name', 'email', 'role', 'phone', 'is_active'])], 201);
    }

    public function updateUser(Request $request, int $id): JsonResponse
    {
        $user = User::query()->findOrFail($id);
        $data = $request->validate([
            'role' => 'sometimes|in:super_admin,admin,staff,editor',
            'is_active' => 'sometimes|boolean',
        ]);
        $user->update($data);
        return response()->json(['data' => $user->only(['id', 'name', 'email', 'role', 'phone', 'is_active'])]);
    }
}
