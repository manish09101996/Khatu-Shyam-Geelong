<?php

namespace Database\Seeders;

use App\Models\Announcement;
use App\Models\Event;
use App\Models\GalleryItem;
use App\Models\HomeBanner;
use App\Models\PageBlock;
use App\Models\Program;
use App\Models\SiteSetting;
use App\Models\TempleTiming;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin account (override via .env ADMIN_EMAIL / ADMIN_PASSWORD before production)
        User::query()->updateOrCreate(
            ['email' => env('ADMIN_EMAIL', 'admin@khatushyamgeelong.org.au')],
            [
                'name' => 'Society Administrator',
                'password' => Hash::make(env('ADMIN_PASSWORD', 'ShyamAdmin@2027')),
                'role' => 'super_admin',
                'is_active' => true,
            ]
        );

        User::query()->updateOrCreate(
            ['email' => env('STAFF_EMAIL', 'staff@khatushyamgeelong.org.au')],
            [
                'name' => 'Committee Coordinator',
                'password' => Hash::make(env('STAFF_PASSWORD', 'ShyamStaff@2027')),
                'role' => 'staff',
                'is_active' => true,
            ]
        );

        // Site Settings — strictly honest TBC placeholders until committee verifies details
        $settings = [
            ['org_name', 'Khatu Shyam Geelong – Cultural and Educational Society', 'general'],
            ['org_name_hi', 'खाटू श्याम जिलॉन्ग – कल्चरल एंड एजुकेशनल सोसाइटी', 'general'],
            ['tagline', 'Faith, Devotion & Community in Geelong, Victoria, Australia', 'general'],
            ['address', '240 Emmersons Road, Lovely Banks VIC 3213', 'contact'],
            ['address_verified', 'true', 'contact'],
            ['suburb', 'Lovely Banks, Geelong, Victoria, Australia', 'contact'],
            ['phone', '0430 331 187', 'contact'],
            ['whatsapp', '61430331187', 'contact'],
            ['email', 'ishan@arklehomes.com.au', 'contact'],
            ['google_maps_embed_url', 'https://maps.google.com/maps?q=240+Emmersons+Road,+Lovely+Banks+VIC+3213,+Australia&t=&z=15&ie=UTF8&iwloc=&output=embed', 'contact'],
            ['youtube_live_url', '', 'media'],
            ['social_facebook', '', 'social'],
            ['social_instagram', '', 'social'],
            ['social_youtube', '', 'social'],
            ['social_whatsapp', 'https://wa.me/61430331187', 'social'],
            ['abn_placeholder', 'ABN 70 785 503 882', 'legal'],
            ['tax_deductible_status', 'false', 'donations'],
            ['donation_notice', 'Donations support spiritual, cultural, educational, and community programs. Do not assume tax-deductible status unless officially confirmed by the Society.', 'donations'],
            ['seo_title', 'Khatu Shyam Geelong | Cultural and Educational Society, Australia', 'seo'],
            ['seo_description', 'Official website of Khatu Shyam Geelong – Cultural and Educational Society. Hindu spirituality, Shri Khatu Shyam Ji devotion, temple darshan updates, events, Hindi education, and community programs in Geelong, Victoria, Australia.', 'seo'],
            ['ga_measurement_id', '', 'seo'],
            ['gsc_verification', '', 'seo'],
            ['timezone', 'Australia/Melbourne', 'general'],
            ['currency', 'AUD', 'general'],
        ];

        foreach ($settings as [$key, $value, $group]) {
            SiteSetting::query()->updateOrCreate(
                ['key' => $key],
                ['value' => $value, 'group' => $group]
            );
        }

        // Home Banner
        HomeBanner::query()->updateOrCreate(
            ['sort_order' => 1],
            [
                'eyebrow_en' => 'Welcome to Khatu Shyam Geelong',
                'eyebrow_hi' => 'खाटू श्याम जिलॉन्ग में आपका स्वागत है',
                'heading_en' => 'Faith, Devotion & Community',
                'heading_hi' => 'श्रद्धा, भक्ति और समुदाय',
                'subheading_en' => 'Bringing spirituality, Indian culture, education, and community together in the heart of Geelong, Australia.',
                'subheading_hi' => 'जिलॉन्ग, ऑस्ट्रेलिया के हृदय में आध्यात्मिकता, भारतीय संस्कृति, शिक्षा और समुदाय को एक साथ लाना।',
                'hindi_verse' => 'हारे का सहारा, बाबा श्याम हमारा।',
                'image_url' => '/images/hero-shyam-temple.jpg',
                'is_active' => true,
            ]
        );

        // Editable Page Blocks
        $blocks = [
            [
                'page_slug' => 'home',
                'section_key' => 'welcome',
                'title_en' => 'Welcome to Khatu Shyam Geelong',
                'title_hi' => 'खाटू श्याम जिलॉन्ग में आपका स्वागत है',
                'body_en' => "Khatu Shyam Geelong – Cultural and Educational Society is a dedicated community initiative bringing together devotion, Indian cultural heritage, education, and compassionate service in Geelong, Victoria, Australia. Guided by the timeless blessings of Shri Khatu Shyam Ji, we aim to nurture a welcoming spiritual sanctuary where families, elders, youth, and children can gather in harmony, celebrate sacred festivals, learn cultural traditions, and support one another.",
                'body_hi' => 'खाटू श्याम जिलॉन्ग – कल्चरल एंड एजुकेशनल सोसाइटी जिलॉन्ग, विक्टोरिया, ऑस्ट्रेलिया में भक्ति, भारतीय सांस्कृतिक विरासत, शिक्षा और सेवा को एक साथ लाने की एक समर्पित सामुदायिक पहल है।',
                'image_url' => '/images/welcome-aarti.jpg',
                'cta_label' => 'Read More',
                'cta_url' => '/about',
            ],
            [
                'page_slug' => 'home',
                'section_key' => 'deity',
                'title_en' => 'About Shri Khatu Shyam Ji',
                'title_hi' => 'श्री खाटू श्याम जी के बारे में',
                'body_en' => "Revered across India and worldwide as 'Haare Ka Sahara' — the compassionate support of those who feel weary or defeated — Shri Khatu Shyam Ji is the divine manifestation of Barbarika, the grandson of the mighty Pandava warrior Bhima. Remembered in the Mahabharata tradition for his unmatched strength, unwavering devotion, and selfless sacrifice to uphold dharma, Barbarika was blessed by Lord Shri Krishna with His own name 'Shyam' and the eternal promise that devotees who call upon Him with a pure heart will receive grace, courage, and peace.",
                'body_hi' => '‘हारे का सहारा, बाबा श्याम हमारा’ के रूप में पूजनीय श्री खाटू श्याम जी महाबली भीम के पौत्र बर्बरीक का दिव्य स्वरूप हैं।',
                'image_url' => '/images/shyam-baba-portrait.jpg',
                'cta_label' => 'Learn More',
                'cta_url' => '/shri-khatu-shyam-ji',
            ],
        ];

        foreach ($blocks as $block) {
            PageBlock::query()->updateOrCreate(
                ['page_slug' => $block['page_slug'], 'section_key' => $block['section_key']],
                $block
            );
        }

        // Announcements
        Announcement::query()->updateOrCreate(
            ['title_en' => 'Jai Shri Shyam'],
            [
                'title_hi' => 'जय श्री श्याम',
                'message_en' => 'Visit us at 240 Emmersons Road, Lovely Banks VIC 3213. Upcoming Bhajan Sandhya and festival schedules are now open for registration.',
                'message_hi' => 'हमारा पता: 240 Emmersons Road, Lovely Banks VIC 3213। आगामी भजन संध्या और उत्सवों के लिए पंजीकरण प्रारंभ है।',
                'link_url' => '/events',
                'link_label' => 'Explore Events',
                'priority' => 'info',
                'is_active' => true,
            ]
        );

        // Temple & Darshan Timings (explicitly editable placeholders)
        $timings = [
            ['opening_hours', 'Temple Opening Hours', 'मंदिर खुलने का समय', 'Monday – Sunday', 'To Be Confirmed (editable via Admin)', 'Official opening hours will be updated once the venue schedule is finalised.', true, 1],
            ['aarti', 'Morning Aarti (Mangala / Shringar)', 'प्रातः आरती (मंगला / शृंगार)', 'Daily', 'To Be Confirmed (AEST/AEDT)', 'Update this timing from Admin → Temple & Darshan.', true, 2],
            ['aarti', 'Evening Aarti (Sandhya / Shayan)', 'संध्या आरती (शयन आरती)', 'Daily', 'To Be Confirmed (AEST/AEDT)', 'Evening aarti timing will be confirmed prior to regular gatherings.', true, 3],
            ['darshan', 'Special Darshan & Ekadashi', 'विशेष दर्शन एवं एकादशी', 'Shukla Paksha Ekadashi & Festivals', 'Announced prior to each occasion', 'Check our Events & Festivals page or announcements bar for special darshan notices.', true, 4],
            ['bhajan', 'Bhajan & Kirtan Gatherings', 'भजन एवं कीर्तन संध्या', 'Scheduled Community Gatherings', 'Dates announced via Events page', 'Families and devotees across Geelong and Victoria are warmly welcomed.', true, 5],
            ['visitor_info', 'Visitor Etiquette & Guidance', 'आगंतुक दिशानिर्देश', 'All Visits', 'Modest traditional attire appreciated', 'Please remove footwear before entering the prayer hall, keep mobile phones on silent, and follow volunteer guidance.', false, 6],
        ];

        foreach ($timings as [$cat, $titleEn, $titleHi, $day, $time, $notes, $placeholder, $order]) {
            TempleTiming::query()->firstOrCreate(
                ['category' => $cat, 'title_en' => $titleEn],
                [
                    'title_hi' => $titleHi,
                    'day_label' => $day,
                    'time_label' => $time,
                    'notes' => $notes,
                    'is_placeholder' => $placeholder,
                    'sort_order' => $order,
                    'is_active' => true,
                ]
            );
        }

        // Upcoming Events (Australia/Melbourne timezone, venue explicitly TBC)
        $events = [
            [
                'slug' => 'shri-shyam-bhajan-sandhya',
                'title_en' => 'Shri Shyam Bhajan Sandhya',
                'title_hi' => 'श्री श्याम भजन संध्या',
                'category' => 'Bhajan Sandhya',
                'event_date' => '2027-02-20',
                'start_time' => '18:00',
                'end_time' => '21:00',
                'location' => 'Geelong Community Venue (TBC)',
                'short_description_en' => 'An uplifting evening of devotional hymns, collective prayer, aarti, and community prasad dedicated to Baba Shyam.',
                'short_description_hi' => 'बाबा श्याम को समर्पित भजन, सामूहिक प्रार्थना, आरती और प्रसाद की एक पावन संध्या।',
                'description_en' => 'Join devotees from Geelong and surrounding regions for an evening filled with devotional singing, sacred aarti, and warm fellowship. Exact venue and timings will be confirmed and updated through the admin dashboard prior to the gathering.',
                'description_hi' => 'जिलॉन्ग और आसपास के क्षेत्रों के भक्तों के साथ भक्ति संगीत, पावन आरती और सामुदायिक मिलन में शामिल हों।',
                'image_url' => '/images/event-bhajan-sandhya.jpg',
                'poster_url' => '/images/event-bhajan-sandhya.jpg',
                'is_featured' => true,
            ],
            [
                'slug' => 'phalguna-mahotsav',
                'title_en' => 'Phalguna Mahotsav',
                'title_hi' => 'फाल्गुन महोत्सव',
                'category' => 'Major Festival',
                'event_date' => '2027-03-19',
                'start_time' => '10:00',
                'end_time' => '16:00',
                'location' => 'Geelong, Victoria (Venue TBC)',
                'short_description_en' => 'Our annual devotional celebration honouring Shri Khatu Shyam Ji with floral shringar, Nishan procession traditions, and bhajans.',
                'short_description_hi' => 'पुष्प शृंगार, निशान परंपरा और भजनों के साथ श्री खाटू श्याम जी का वार्षिक उत्सव।',
                'description_en' => 'Celebrating the auspicious month of Phalguna with devotion, sacred songs, cultural reflections, and family participation. Please register your interest so the committee can share confirmed venue and schedule updates.',
                'description_hi' => 'श्रद्धा, भक्ति संगीत, सांस्कृतिक प्रस्तुतियों और पारिवारिक सहभागिता के साथ पावन फाल्गुन माह का उत्सव।',
                'image_url' => '/images/event-phalguna-festival.jpg',
                'poster_url' => '/images/event-phalguna-festival.jpg',
                'is_featured' => true,
            ],
            [
                'slug' => 'ekadashi-celebrations',
                'title_en' => 'Ekadashi Celebrations',
                'title_hi' => 'एकादशी उत्सव',
                'category' => 'Ekadashi',
                'event_date' => '2027-02-04',
                'start_time' => '18:30',
                'end_time' => '20:30',
                'location' => 'Geelong, Victoria (Venue TBC)',
                'short_description_en' => 'Monthly Shukla Paksha Ekadashi prayer gathering with Shyam Path, bhajans, and evening aarti.',
                'short_description_hi' => 'श्याम पाठ, भजन और संध्या आरती के साथ मासिक शुक्ल पक्ष एकादशी सत्संग।',
                'description_en' => 'Ekadashi holds deep spiritual importance for devotees of Shri Khatu Shyam Ji. Register to receive confirmed venue details and updates for upcoming monthly gatherings.',
                'description_hi' => 'श्री खाटू श्याम जी के भक्तों के लिए एकादशी का विशेष आध्यात्मिक महत्व है।',
                'image_url' => '/images/welcome-aarti.jpg',
                'poster_url' => '/images/welcome-aarti.jpg',
                'is_featured' => true,
            ],
            [
                'slug' => 'holi-celebrations',
                'title_en' => 'Holi Celebrations',
                'title_hi' => 'होली उत्सव',
                'category' => 'Festival',
                'event_date' => '2027-03-22',
                'start_time' => '11:00',
                'end_time' => '14:00',
                'location' => 'Geelong, Victoria (Venue TBC)',
                'short_description_en' => 'Family-friendly festival of colours with flower Holi traditions, bhajans, and cultural fellowship.',
                'short_description_hi' => 'फूलों की होली, भजनों और सामुदायिक मिलन के साथ पारिवारिक होली उत्सव।',
                'description_en' => 'Welcome the spirit of joy, unity, and devotion with traditional music and gentle community celebrations suitable for all ages.',
                'description_hi' => 'सभी आयु वर्ग के लिए पारंपरिक संगीत और भक्तिमय होली उत्सव।',
                'image_url' => '/images/event-phalguna-festival.jpg',
                'poster_url' => '/images/event-phalguna-festival.jpg',
                'is_featured' => false,
            ],
            [
                'slug' => 'janmashtami-celebration',
                'title_en' => 'Janmashtami Celebration',
                'title_hi' => 'जन्माष्टमी महोत्सव',
                'category' => 'Major Festival',
                'event_date' => '2027-08-25',
                'start_time' => '17:30',
                'end_time' => '22:30',
                'location' => 'Geelong, Victoria (Venue TBC)',
                'short_description_en' => "Celebrating the divine birth of Lord Shri Krishna with devotional chanting, children's cultural presentations, and midnight aarti.",
                'short_description_hi' => 'भजन-कीर्तन, बच्चों की सांस्कृतिक प्रस्तुतियों और मध्यरात्रि आरती के साथ श्रीकृष्ण जन्माष्टमी।',
                'description_en' => 'A sacred night of devotion honouring Lord Krishna with kirtan, cultural storytelling, and community prayers.',
                'description_hi' => 'कीर्तन, सांस्कृतिक कथाओं और सामुदायिक प्रार्थना की पावन रात्रि।',
                'image_url' => '/images/shyam-baba-portrait.jpg',
                'poster_url' => '/images/shyam-baba-portrait.jpg',
                'is_featured' => false,
            ],
            [
                'slug' => 'diwali-celebrations',
                'title_en' => 'Diwali Celebrations',
                'title_hi' => 'दीपावली उत्सव',
                'category' => 'Major Festival',
                'event_date' => '2027-10-29',
                'start_time' => '17:30',
                'end_time' => '21:30',
                'location' => 'Geelong, Victoria (Venue TBC)',
                'short_description_en' => 'Festival of lights bringing together families in Geelong for Lakshmi-Ganesh pooja, diya lighting, and cultural programs.',
                'short_description_hi' => 'लक्ष्मी-गणेश पूजन, दीप प्रज्वलन और सांस्कृतिक कार्यक्रमों के साथ दीपावली उत्सव।',
                'description_en' => 'Celebrate the triumph of light, wisdom, and harmony with community prayers, traditional decorations, and cultural fellowship.',
                'description_hi' => 'प्रकाश, ज्ञान और सद्भाव के इस पर्व को परिवारों के साथ मनाएं।',
                'image_url' => '/images/welcome-aarti.jpg',
                'poster_url' => '/images/welcome-aarti.jpg',
                'is_featured' => false,
            ],
            [
                'slug' => 'community-satsang',
                'title_en' => 'Community Satsang & Cultural Program',
                'title_hi' => 'सामुदायिक सत्संग एवं सांस्कृतिक कार्यक्रम',
                'category' => 'Satsang',
                'event_date' => '2027-05-15',
                'start_time' => '16:00',
                'end_time' => '18:30',
                'location' => 'Geelong, Victoria (Venue TBC)',
                'short_description_en' => 'An afternoon of spiritual dialogue, collective prayers, youth cultural sharing, and afternoon tea.',
                'short_description_hi' => 'आध्यात्मिक संवाद, सामूहिक प्रार्थना और युवा सांस्कृतिक सहभागिता।',
                'description_en' => 'Open to all families and community members wishing to connect, reflect, and share in our growing cultural circle.',
                'description_hi' => 'सभी परिवारों और समुदाय के सदस्यों का हार्दिक स्वागत है।',
                'image_url' => '/images/activity-cultural-education.jpg',
                'poster_url' => '/images/activity-cultural-education.jpg',
                'is_featured' => false,
            ],
        ];

        foreach ($events as $event) {
            Event::query()->updateOrCreate(
                ['slug' => $event['slug']],
                array_merge($event, [
                    'timezone' => 'Australia/Melbourne',
                    'is_location_tbc' => true,
                    'registration_open' => true,
                    'is_published' => true,
                ])
            );
        }

        // Cultural & Educational Activities
        $programs = [
            ['hindi-language-classes', 'Hindi Language Classes', 'हिंदी भाषा कक्षाएं', 'Language & Heritage', 'Proposed — Schedule TBC', 'Children & Beginners', 'Engaging Hindi reading, writing, and conversational classes helping young Australians stay connected to their heritage.', 'बच्चों और शुरुआती सीखने वालों के लिए हिंदी पढ़ने, लिखने और बोलने की कक्षाएं।', 'Our proposed Hindi classes will focus on foundational Devanagari literacy, everyday vocabulary, storytelling, and respectful cultural communication in a welcoming environment.', '/images/activity-cultural-education.jpg', 'proposed', 1],
            ['indian-cultural-education', 'Indian Cultural Education', 'भारतीय सांस्कृतिक शिक्षा', 'Culture', 'Proposed — Monthly Workshops', 'Families & Youth', 'Interactive sessions exploring Indian festivals, traditions, classical music appreciation, values, and living heritage.', 'भारतीय त्योहारों, परंपराओं, संगीत और जीवन मूल्यों पर आधारित संवादात्मक सत्र।', 'Helping families understand the meaning behind sacred celebrations, rituals, and regional traditions across India.', '/images/event-phalguna-festival.jpg', 'proposed', 2],
            ['spiritual-workshops', 'Spiritual Workshops', 'आध्यात्मिक कार्यशालाएं', 'Spirituality', 'Proposed — Quarterly Sessions', 'All Ages', 'Guided reflections on the Bhagavad Gita, teachings of Shri Khatu Shyam Ji, and practical dharma for modern family life.', 'भगवद्गीता, श्री खाटू श्याम जी के संदेश और जीवन मूल्यों पर आधारित सत्र।', 'Creating peaceful spaces for enquiry, gratitude, contemplation, and timeless spiritual wisdom.', '/images/welcome-aarti.jpg', 'proposed', 3],
            ['childrens-cultural-activities', "Children's Cultural Activities", 'बाल सांस्कृतिक गतिविधियाँ', 'Youth', 'Proposed — Festival Seasons', 'Ages 5–14', 'Creative arts, festival storytelling, devotional songs, and traditional crafts designed to nurture confidence and belonging.', 'बच्चों के लिए कला, उत्सव कथाएं, भजन और पारंपरिक शिल्प गतिविधियाँ।', 'Inspiring the next generation through joyful cultural participation and community friendships.', '/images/activity-cultural-education.jpg', 'proposed', 4],
            ['yoga-and-meditation', 'Yoga & Meditation', 'योग एवं ध्यान', 'Wellbeing', 'Proposed — Weekend Mornings', 'Adults & Seniors', 'Gentle community yoga, pranayama breathing, and guided mindfulness sessions promoting physical and emotional balance.', 'शारीरिक और मानसिक संतुलन के लिए सामुदायिक योग, प्राणायाम और ध्यान सत्र।', 'Rooted in traditional Indian wellness principles and accessible for beginners of all backgrounds.', '/images/hero-shyam-temple.jpg', 'proposed', 5],
            ['religious-education', 'Religious Education & Awareness', 'धार्मिक शिक्षा एवं जागरूकता', 'Spirituality', 'Proposed — Ongoing', 'Families', 'Accessible study circles introducing shlokas, prayer etiquette, and community awareness programs in English and Hindi.', 'हिंदी और अंग्रेजी में श्लोक, प्रार्थना परंपरा और सामुदायिक जागरूकता कार्यक्रम।', 'Supporting intergenerational learning and community wellbeing in an inclusive Australian setting.', '/images/event-bhajan-sandhya.jpg', 'proposed', 6],
        ];

        foreach ($programs as [$slug, $tEn, $tHi, $cat, $sched, $aud, $sEn, $sHi, $dEn, $img, $status, $order]) {
            Program::query()->updateOrCreate(
                ['slug' => $slug],
                [
                    'title_en' => $tEn,
                    'title_hi' => $tHi,
                    'category' => $cat,
                    'schedule_label' => $sched,
                    'audience' => $aud,
                    'summary_en' => $sEn,
                    'summary_hi' => $sHi,
                    'description_en' => $dEn,
                    'image_url' => $img,
                    'status' => $status,
                    'sort_order' => $order,
                    'is_active' => true,
                ]
            );
        }

        // Gallery Items
        $gallery = [
            ['Shri Khatu Shyam Ji – Divine Darshan', 'श्री खाटू श्याम जी – दिव्य दर्शन', 'deity', 'image', '/images/shyam-baba-portrait.jpg', 'Devotional artwork representing Shri Khatu Shyam Ji adorned in marigold and rose shringar.', 1, true],
            ['Sacred Temple Sanctuary Ambience', 'पावन मंदिर वातावरण', 'temple', 'image', '/images/hero-shyam-temple.jpg', 'Traditional temple arches, warm golden illumination, and floral devotion.', 2, true],
            ['Aarti Thali & Ghee Diyas', 'आरती थाली एवं दीप', 'temple', 'image', '/images/welcome-aarti.jpg', 'Evening prayers with brass lamps, incense, and fresh marigold offerings.', 3, true],
            ['Bhajan Sandhya Evening Setup', 'भजन संध्या की पावन तैयारी', 'bhajan', 'image', '/images/event-bhajan-sandhya.jpg', 'Traditional harmonium, tabla, and marigold garlands prepared for devotional singing.', 4, true],
            ['Phalguna Mahotsav Decor', 'फाल्गुन महोत्सव सज्जा', 'celebrations', 'image', '/images/event-phalguna-festival.jpg', 'Maroon and gold Nishan flags with floral torans celebrating sacred traditions.', 5, true],
            ['Cultural & Educational Heritage', 'सांस्कृतिक एवं शैक्षिक विरासत', 'cultural', 'image', '/images/activity-cultural-education.jpg', 'Nurturing Hindi literacy, spiritual study, and Indian cultural values in Geelong.', 6, true],
        ];

        foreach ($gallery as [$tEn, $tHi, $cat, $type, $url, $caption, $order, $featured]) {
            GalleryItem::query()->firstOrCreate(
                ['title_en' => $tEn],
                [
                    'title_hi' => $tHi,
                    'category' => $cat,
                    'media_type' => $type,
                    'media_url' => $url,
                    'caption' => $caption,
                    'sort_order' => $order,
                    'is_featured' => $featured,
                    'is_active' => true,
                ]
            );
        }
    }
}
