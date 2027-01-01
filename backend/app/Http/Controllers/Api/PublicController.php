<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Announcement;
use App\Models\Event;
use App\Models\GalleryItem;
use App\Models\HomeBanner;
use App\Models\PageBlock;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Models\TempleTiming;
use Illuminate\Http\JsonResponse;

class PublicController extends Controller
{
    public function bootstrap(): JsonResponse
    {
        $now = now('Australia/Melbourne');

        return response()->json([
            'data' => [
                'settings' => SiteSetting::getMap(),
                'banner' => HomeBanner::query()->where('is_active', true)->orderBy('sort_order')->first(),
                'announcements' => Announcement::query()
                    ->where('is_active', true)
                    ->where(function ($q) use ($now) {
                        $q->whereNull('starts_at')->orWhere('starts_at', '<=', $now);
                    })
                    ->where(function ($q) use ($now) {
                        $q->whereNull('ends_at')->orWhere('ends_at', '>=', $now);
                    })
                    ->latest()
                    ->get(),
                'timings' => TempleTiming::query()->where('is_active', true)->orderBy('sort_order')->get(),
                'events' => Event::query()
                    ->where('is_published', true)
                    ->withCount('registrations')
                    ->orderBy('event_date')
                    ->get(),
                'programs' => Program::query()->where('is_active', true)->orderBy('sort_order')->get(),
                'gallery' => GalleryItem::query()->where('is_active', true)->orderBy('sort_order')->get(),
                'page_blocks' => PageBlock::query()->get(),
            ],
        ]);
    }

    public function events(): JsonResponse
    {
        $events = Event::query()
            ->where('is_published', true)
            ->withCount('registrations')
            ->orderBy('event_date')
            ->get();

        return response()->json(['data' => $events]);
    }

    public function eventBySlug(string $slug): JsonResponse
    {
        $event = Event::query()
            ->where('slug', $slug)
            ->where('is_published', true)
            ->withCount('registrations')
            ->firstOrFail();

        return response()->json(['data' => $event]);
    }

    public function timings(): JsonResponse
    {
        return response()->json([
            'data' => TempleTiming::query()->where('is_active', true)->orderBy('sort_order')->get(),
        ]);
    }

    public function programs(): JsonResponse
    {
        return response()->json([
            'data' => Program::query()->where('is_active', true)->orderBy('sort_order')->get(),
        ]);
    }

    public function gallery(): JsonResponse
    {
        return response()->json([
            'data' => GalleryItem::query()->where('is_active', true)->orderBy('sort_order')->get(),
        ]);
    }

    public function settings(): JsonResponse
    {
        return response()->json([
            'data' => SiteSetting::getMap(),
            'payment_gateways' => [
                'stripe_enabled' => !empty(env('STRIPE_SECRET_KEY')),
                'paypal_enabled' => !empty(env('PAYPAL_CLIENT_ID')) && !empty(env('PAYPAL_SECRET')),
            ],
        ]);
    }
}
