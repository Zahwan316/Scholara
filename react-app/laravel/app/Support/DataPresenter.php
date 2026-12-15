<?php

namespace App\Support;

use App\Models\Lecturer;
use App\Models\LecturerBookmark;
use App\Models\Publication;
use App\Models\Research;
use App\Models\ResearchNews;
use App\Models\ThesisTopic;
use App\Models\TopicApplication;
use App\Models\User;

class DataPresenter
{
    public static function user(User $user, bool $withLecturer = true): array
    {
        if ($withLecturer) {
            $user->loadMissing('lecturer.kbk');
        }

        $lecturer = $user->lecturer;

        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'nim' => $user->nim,
            'role' => $user->role,
            'is_active' => (bool) $user->is_active,
            'photo_url' => $user->photo_url,
            'created_at' => $user->created_at?->toIso8601String(),
            'lecturer' => $lecturer ? self::lecturer($lecturer) : null,
        ];
    }

    public static function lecturer(Lecturer $lecturer): array
    {
        $lecturer->loadMissing(['user', 'kbk']);

        $name = $lecturer->user?->name ?? 'Tanpa Nama';
        $displayName = trim(($lecturer->title ? $lecturer->title.' ' : '').$name);

        return [
            'id' => $lecturer->id,
            'user_id' => $lecturer->user_id,
            'kbk_id' => $lecturer->kbk_id,
            'study_programs' => $lecturer->study_programs,
            'nidn' => $lecturer->nidn,
            'title' => $lecturer->title,
            'name' => $name,
            'display_name' => $displayName,
            'email' => $lecturer->user?->email,
            'functional_position' => $lecturer->functional_position,
            'education' => $lecturer->education,
            'bio' => $lecturer->bio,
            'expertise' => $lecturer->expertise,
            'subjects' => $lecturer->subjects,
            'photo_url' => $lecturer->photo_url,
            'sinta_id' => $lecturer->sinta_id,
            'scopus_id' => $lecturer->scopus_id,
            'scholar_id' => $lecturer->scholar_id,
            'orcid' => $lecturer->orcid,
            'sinta_score_overall' => (float) $lecturer->sinta_score_overall,
            'sinta_score_3yr' => (float) $lecturer->sinta_score_3yr,
            'h_index' => (int) $lecturer->h_index,
            'total_citations' => (int) $lecturer->total_citations,
            'last_synced_at' => $lecturer->last_synced_at?->toIso8601String(),
            'kbk' => $lecturer->kbk ? [
                'id' => $lecturer->kbk->id,
                'name' => $lecturer->kbk->name,
                'study_program' => $lecturer->kbk->study_program,
                'color_tag' => $lecturer->kbk->color_tag,
            ] : null,
            'publications_count' => $lecturer->publications_count
                ?? ($lecturer->relationLoaded('publications') ? $lecturer->publications->count() : $lecturer->publications()->count()),
            'researches_count' => $lecturer->researches_count
                ?? ($lecturer->relationLoaded('researches') ? $lecturer->researches->count() : $lecturer->researches()->count()),
            'thesis_topics_count' => $lecturer->thesis_topics_count
                ?? ($lecturer->relationLoaded('thesisTopics') ? $lecturer->thesisTopics->count() : $lecturer->thesisTopics()->count()),
        ];
    }

    public static function publication(Publication $publication, bool $withLecturer = true): array
    {
        if ($withLecturer) {
            $publication->loadMissing(['lecturer.user', 'lecturer.kbk']);
        }

        return [
            'id' => $publication->id,
            'lecturer_id' => $publication->lecturer_id,
            'title' => $publication->title,
            'year' => (int) $publication->year,
            'venue' => $publication->venue,
            'citations' => (int) $publication->citations,
            'source' => $publication->source,
            'link' => $publication->link,
            'sinta_tier' => $publication->sinta_tier,
            'is_scopus' => (bool) $publication->is_scopus,
            'is_featured' => (bool) $publication->is_featured,
            'created_at' => $publication->created_at?->toIso8601String(),
            'lecturer' => $withLecturer && $publication->lecturer ? [
                'id' => $publication->lecturer->id,
                'display_name' => $publication->lecturer->displayName(),
                'nidn' => $publication->lecturer->nidn,
                'photo_url' => $publication->lecturer->photo_url,
                'sinta_id' => $publication->lecturer->sinta_id,
                'scholar_id' => $publication->lecturer->scholar_id,
                'kbk' => $publication->lecturer->kbk ? [
                    'id' => $publication->lecturer->kbk->id,
                    'name' => $publication->lecturer->kbk->name,
                    'color_tag' => $publication->lecturer->kbk->color_tag,
                ] : null,
            ] : null,
        ];
    }

    public static function research(Research $research): array
    {
        $research->loadMissing(['lecturer.user']);

        return [
            'id' => $research->id,
            'lecturer_id' => $research->lecturer_id,
            'title' => $research->title,
            'type' => $research->type,
            'funding_source' => $research->funding_source,
            'year' => (int) $research->year,
            'role' => $research->role,
            'lecturer' => $research->lecturer ? [
                'id' => $research->lecturer->id,
                'display_name' => $research->lecturer->displayName(),
            ] : null,
        ];
    }

    public static function topic(ThesisTopic $topic, bool $withLecturer = true): array
    {
        if ($withLecturer) {
            $topic->loadMissing(['lecturer.user', 'lecturer.kbk']);
        }

        $approved = $topic->approved_applications_count
            ?? $topic->applications()->where('status', 'disetujui')->count();
        $quota = (int) $topic->quota;

        return [
            'id' => $topic->id,
            'lecturer_id' => $topic->lecturer_id,
            'title' => $topic->title,
            'description' => $topic->description,
            'quota' => $quota,
            'status' => $topic->status,
            'approved_count' => (int) $approved,
            'remaining_quota' => max($quota - (int) $approved, 0),
            'applications_count' => $topic->applications_count
                ?? $topic->applications()->count(),
            'created_at' => $topic->created_at?->toIso8601String(),
            'lecturer' => $withLecturer && $topic->lecturer ? [
                'id' => $topic->lecturer->id,
                'display_name' => $topic->lecturer->displayName(),
                'title' => $topic->lecturer->title,
                'photo_url' => $topic->lecturer->photo_url,
                'kbk' => $topic->lecturer->kbk ? [
                    'id' => $topic->lecturer->kbk->id,
                    'name' => $topic->lecturer->kbk->name,
                    'color_tag' => $topic->lecturer->kbk->color_tag,
                ] : null,
            ] : null,
        ];
    }

    public static function application(TopicApplication $application): array
    {
        $application->loadMissing(['student', 'topic.lecturer.user', 'topic.lecturer.kbk']);

        return [
            'id' => $application->id,
            'topic_id' => $application->topic_id,
            'student_id' => $application->student_id,
            'proposal_summary' => $application->proposal_summary,
            'status' => $application->status,
            'lecturer_note' => $application->lecturer_note,
            'submitted_at' => $application->created_at?->toIso8601String(),
            'student' => $application->student ? [
                'id' => $application->student->id,
                'name' => $application->student->name,
                'nim' => $application->student->nim,
                'email' => $application->student->email,
            ] : null,
            'topic' => $application->topic ? [
                'id' => $application->topic->id,
                'title' => $application->topic->title,
                'quota' => (int) $application->topic->quota,
                'status' => $application->topic->status,
                'lecturer' => $application->topic->lecturer ? [
                    'id' => $application->topic->lecturer->id,
                    'display_name' => $application->topic->lecturer->displayName(),
                    'photo_url' => $application->topic->lecturer->photo_url,
                    'kbk' => $application->topic->lecturer->kbk ? [
                        'id' => $application->topic->lecturer->kbk->id,
                        'name' => $application->topic->lecturer->kbk->name,
                        'color_tag' => $application->topic->lecturer->kbk->color_tag,
                    ] : null,
                ] : null,
            ] : null,
        ];
    }

    public static function news(ResearchNews $news): array
    {
        $news->loadMissing('author');

        return [
            'id' => $news->id,
            'author_id' => $news->author_id,
            'title' => $news->title,
            'content' => $news->content,
            'category' => $news->category,
            'published_at' => $news->published_at?->toDateString(),
            'author' => $news->author?->name,
        ];
    }

    public static function bookmark(LecturerBookmark $bookmark): array
    {
        return [
            'id' => $bookmark->id,
            'lecturer_id' => $bookmark->lecturer_id,
            'created_at' => $bookmark->created_at?->toIso8601String(),
            'lecturer' => $bookmark->lecturer ? self::lecturer($bookmark->lecturer) : null,
        ];
    }
}
