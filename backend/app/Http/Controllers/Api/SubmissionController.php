<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\NotificationMail;
use App\Models\ContactEnquiry;
use App\Models\Donation;
use App\Models\Event;
use App\Models\EventRegistration;
use App\Models\Member;
use App\Models\NewsletterSubscriber;
use App\Models\SiteSetting;
use App\Models\Volunteer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class SubmissionController extends Controller
{
    private function isSpam(Request $request): bool
    {
        return filled($request->input('website_hp'));
    }

    private function safeMail(string $to, NotificationMail $mail): void
    {
        if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
            return;
        }
        try {
            Mail::to($to)->send($mail);
        } catch (\Throwable $e) {
            Log::warning('Email delivery skipped/failed: ' . $e->getMessage());
        }
    }

    private function notifyAdmin(string $subject, string $heading, string $body, array $details): void
    {
        $adminEmail = env('ADMIN_NOTIFY_EMAIL') ?: (SiteSetting::getMap()['email'] ?? '');
        // Extract raw email if placeholder suffix exists
        if (preg_match('/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/', $adminEmail, $m)) {
            $this->safeMail($m[0], new NotificationMail($subject, $heading, $body, $details));
        }
    }

    public function contact(Request $request): JsonResponse
    {
        if ($this->isSpam($request)) {
            return response()->json(['message' => 'Thank you for your enquiry.']);
        }

        $validated = $request->validate([
            'full_name' => 'required|string|max:150',
            'email' => 'required|email|max:190',
            'phone' => 'nullable|string|max:40',
            'subject' => 'required|string|max:190',
            'message' => 'required|string|min:8|max:4000',
        ]);

        $enquiry = ContactEnquiry::query()->create($validated);

        $details = [
            'Reference' => 'ENQ-' . str_pad((string) $enquiry->id, 5, '0', STR_PAD_LEFT),
            'Name' => $enquiry->full_name,
            'Email' => $enquiry->email,
            'Phone' => $enquiry->phone ?: 'Not provided',
            'Subject' => $enquiry->subject,
        ];

        $this->safeMail(
            $enquiry->email,
            new NotificationMail(
                'We received your enquiry – Khatu Shyam Geelong',
                'Jai Shri Shyam, ' . $enquiry->full_name,
                'Thank you for reaching out to Khatu Shyam Geelong – Cultural and Educational Society. Our committee will review your message and respond as soon as possible.',
                $details
            )
        );

        $this->notifyAdmin(
            'New Contact Enquiry: ' . $enquiry->subject,
            'New Website Enquiry',
            $enquiry->message,
            $details
        );

        return response()->json([
            'message' => 'Thank you! Your enquiry has been received and a confirmation email has been queued.',
            'data' => $enquiry,
        ], 201);
    }

    public function eventRegister(Request $request): JsonResponse
    {
        if ($this->isSpam($request)) {
            return response()->json(['message' => 'Registration received.']);
        }

        $validated = $request->validate([
            'event_id' => 'required|exists:events,id',
            'full_name' => 'required|string|max:150',
            'email' => 'required|email|max:190',
            'phone' => 'nullable|string|max:40',
            'attendees_count' => 'required|integer|min:1|max:20',
            'notes' => 'nullable|string|max:1000',
        ]);

        $event = Event::query()->findOrFail($validated['event_id']);
        if (!$event->registration_open) {
            return response()->json(['message' => 'Registration for this event is currently closed.'], 422);
        }

        $registration = EventRegistration::query()->create($validated);

        $details = [
            'Event' => $event->title_en,
            'Date' => $event->event_date->format('d F Y'),
            'Time (Melbourne)' => $event->start_time . ($event->end_time ? ' – ' . $event->end_time : ''),
            'Venue' => $event->location,
            'Name' => $registration->full_name,
            'Attendees' => (string) $registration->attendees_count,
        ];

        $this->safeMail(
            $registration->email,
            new NotificationMail(
                'Event Registration Confirmed – ' . $event->title_en,
                'Jai Shri Shyam, ' . $registration->full_name,
                'Your registration for ' . $event->title_en . ' has been recorded. Any venue or timing updates will be shared via email and our website announcements.',
                $details
            )
        );

        $this->notifyAdmin(
            'New Event Registration: ' . $event->title_en,
            'Event Registration Received',
            'A devotee registered for ' . $event->title_en . '.',
            $details
        );

        return response()->json([
            'message' => 'Registration confirmed for ' . $event->title_en . '. Jai Shri Shyam!',
            'data' => $registration,
        ], 201);
    }

    public function membership(Request $request): JsonResponse
    {
        if ($this->isSpam($request)) {
            return response()->json(['message' => 'Application received.']);
        }

        $validated = $request->validate([
            'full_name' => 'required|string|max:150',
            'email' => 'required|email|max:190',
            'phone' => 'nullable|string|max:40',
            'suburb' => 'nullable|string|max:120',
            'membership_type' => 'required|in:individual,family,life,patron',
            'family_count' => 'nullable|integer|min:1|max:20',
            'notes' => 'nullable|string|max:1500',
        ]);

        $member = Member::query()->create($validated);

        $details = [
            'Applicant' => $member->full_name,
            'Email' => $member->email,
            'Membership Type' => ucfirst($member->membership_type),
            'Suburb' => $member->suburb ?: 'Geelong Region',
            'Family Members' => (string) ($member->family_count ?? 1),
        ];

        $this->safeMail(
            $member->email,
            new NotificationMail(
                'Membership Application Received – Khatu Shyam Geelong',
                'Welcome to Our Shyam Family',
                'Thank you for applying for membership with Khatu Shyam Geelong – Cultural and Educational Society. The committee will review your application and contact you with next steps.',
                $details
            )
        );

        $this->notifyAdmin('New Membership Application', 'Membership Application', 'New member application submitted.', $details);

        return response()->json([
            'message' => 'Thank you! Your membership application has been submitted for committee review.',
            'data' => $member,
        ], 201);
    }

    public function volunteer(Request $request): JsonResponse
    {
        if ($this->isSpam($request)) {
            return response()->json(['message' => 'Application received.']);
        }

        $validated = $request->validate([
            'full_name' => 'required|string|max:150',
            'email' => 'required|email|max:190',
            'phone' => 'nullable|string|max:40',
            'type' => 'required|in:volunteer,seva,sponsor',
            'area_of_interest' => 'nullable|string|max:160',
            'availability' => 'nullable|string|max:160',
            'sponsorship_event' => 'nullable|string|max:190',
            'notes' => 'nullable|string|max:2000',
        ]);

        $volunteer = Volunteer::query()->create($validated);

        $label = match ($volunteer->type) {
            'seva' => 'Seva Participation',
            'sponsor' => 'Event Sponsorship',
            default => 'Volunteer Application',
        };

        $details = [
            'Type' => $label,
            'Name' => $volunteer->full_name,
            'Email' => $volunteer->email,
            'Interest / Area' => $volunteer->area_of_interest ?: 'General Support',
            'Availability' => $volunteer->availability ?: 'Flexible',
        ];
        if ($volunteer->sponsorship_event) {
            $details['Sponsorship Event'] = $volunteer->sponsorship_event;
        }

        $this->safeMail(
            $volunteer->email,
            new NotificationMail(
                $label . ' Received – Khatu Shyam Geelong',
                'Thank You for Your Seva Spirit',
                'We gratefully acknowledge your interest in supporting Khatu Shyam Geelong – Cultural and Educational Society. A coordinator will be in touch soon.',
                $details
            )
        );

        $this->notifyAdmin('New ' . $label, $label, $volunteer->notes ?: 'No additional notes.', $details);

        return response()->json([
            'message' => 'Thank you! Your ' . strtolower($label) . ' has been received.',
            'data' => $volunteer,
        ], 201);
    }

    public function donate(Request $request): JsonResponse
    {
        if ($this->isSpam($request)) {
            return response()->json(['message' => 'Thank you for your generosity.']);
        }

        $validated = $request->validate([
            'donor_name' => 'required|string|max:150',
            'donor_email' => 'required|email|max:190',
            'donor_phone' => 'nullable|string|max:40',
            'amount_aud' => 'required|numeric|min:1|max:100000',
            'frequency' => 'required|in:one_time,monthly',
            'purpose' => 'required|string|max:120',
            'payment_provider' => 'required|in:stripe,paypal,pledge',
            'message' => 'nullable|string|max:1000',
            'is_anonymous' => 'boolean',
        ]);

        $receiptNumber = 'KSG-' . now('Australia/Melbourne')->format('Ymd') . '-' . strtoupper(Str::random(6));

        $donation = Donation::query()->create([
            ...$validated,
            'receipt_number' => $receiptNumber,
            'payment_status' => $validated['payment_provider'] === 'pledge' ? 'pledged' : 'pending',
            'is_anonymous' => (bool) ($validated['is_anonymous'] ?? false),
        ]);

        $checkoutUrl = null;
        $providerNote = 'Your donation pledge has been securely recorded. Payment instructions or verified bank/gateway details will be provided by the Society committee once confirmed.';

        // Real Stripe Checkout integration when STRIPE_SECRET_KEY is configured in .env
        if ($validated['payment_provider'] === 'stripe' && filled(env('STRIPE_SECRET_KEY'))) {
            try {
                $frontendUrl = rtrim(env('FRONTEND_URL', 'http://localhost:3000'), '/');
                $payload = [
                    'mode' => $validated['frequency'] === 'monthly' ? 'subscription' : 'payment',
                    'customer_email' => $donation->donor_email,
                    'success_url' => $frontendUrl . '/donations?status=success&receipt=' . $donation->receipt_number,
                    'cancel_url' => $frontendUrl . '/donations?status=cancelled&receipt=' . $donation->receipt_number,
                    'metadata[receipt_number]' => $donation->receipt_number,
                    'line_items[0][quantity]' => 1,
                    'line_items[0][price_data][currency]' => 'aud',
                    'line_items[0][price_data][unit_amount]' => (int) round($donation->amount_aud * 100),
                    'line_items[0][price_data][product_data][name]' => 'Donation: ' . $donation->purpose,
                ];
                if ($validated['frequency'] === 'monthly') {
                    $payload['line_items[0][price_data][recurring][interval]'] = 'month';
                }

                $response = Http::withToken(env('STRIPE_SECRET_KEY'))
                    ->asForm()
                    ->post('https://api.stripe.com/v1/checkout/sessions', $payload);

                if ($response->successful() && filled($response->json('url'))) {
                    $checkoutUrl = $response->json('url');
                    $donation->update(['transaction_ref' => $response->json('id')]);
                    $providerNote = 'Redirecting to secure Stripe Checkout…';
                } else {
                    Log::warning('Stripe Checkout creation failed: ' . $response->body());
                    $providerNote = 'Stripe account is not fully configured yet. Your donation record has been saved as pending so our committee can follow up securely.';
                }
            } catch (\Throwable $e) {
                Log::warning('Stripe exception: ' . $e->getMessage());
            }
        } elseif ($validated['payment_provider'] === 'paypal' && empty(env('PAYPAL_CLIENT_ID'))) {
            $providerNote = 'PayPal merchant credentials are not yet configured in the environment. Your contribution intent has been saved cleanly with a reference receipt.';
        }

        $details = [
            'Receipt Reference' => $donation->receipt_number,
            'Donor' => $donation->is_anonymous ? 'Anonymous (listed privately)' : $donation->donor_name,
            'Amount' => '$' . number_format($donation->amount_aud, 2) . ' AUD',
            'Frequency' => $donation->frequency === 'monthly' ? 'Monthly Recurring' : 'One-Time',
            'Purpose' => $donation->purpose,
            'Status' => ucfirst($donation->payment_status),
        ];

        $this->safeMail(
            $donation->donor_email,
            new NotificationMail(
                'Donation Receipt Reference ' . $donation->receipt_number,
                'Thank You for Your Generosity',
                'Your contribution record has been received by Khatu Shyam Geelong – Cultural and Educational Society. Note: Donations are not claimed as tax-deductible unless officially confirmed by the Society.',
                $details
            )
        );
        $donation->update(['receipt_sent_at' => now()]);

        $this->notifyAdmin(
            'New Donation Record: ' . $donation->receipt_number,
            'Donation Record Created',
            'A supporter initiated a contribution.',
            $details
        );

        return response()->json([
            'message' => $providerNote,
            'checkout_url' => $checkoutUrl,
            'data' => $donation,
        ], 201);
    }

    public function newsletter(Request $request): JsonResponse
    {
        if ($this->isSpam($request)) {
            return response()->json(['message' => 'Subscribed!']);
        }

        $validated = $request->validate([
            'email' => 'required|email|max:190',
            'name' => 'nullable|string|max:150',
        ]);

        $sub = NewsletterSubscriber::query()->updateOrCreate(
            ['email' => strtolower($validated['email'])],
            ['name' => $validated['name'] ?? null, 'status' => 'active']
        );

        $this->safeMail(
            $sub->email,
            new NotificationMail(
                'Welcome to Khatu Shyam Geelong Updates',
                'Jai Shri Shyam!',
                'Thank you for subscribing to our community newsletter. You will receive updates on upcoming Bhajan Sandhya gatherings, Ekadashi dates, cultural festivals, and educational activities in Geelong.'
            )
        );

        return response()->json([
            'message' => 'Thank you for subscribing to Khatu Shyam Geelong updates!',
            'data' => $sub,
        ], 201);
    }
}
