import { EXTRA_LESSONS } from './extraLessons';
import { EXTRA_NOTES, EXTRA_QUIZZES, EXTRA_VIDEOS } from './extraMedia';
import { LESSONS } from './lessons';
import { STUDY_NOTES, TEACHER_LESSON_PLANS, VIDEO_LESSONS } from './mediaAndPlans';
import { QUIZ_PACKS } from './quizzes';

export const ALL_LESSONS = [...LESSONS, ...EXTRA_LESSONS];
export const ALL_QUIZZES = [...QUIZ_PACKS, ...EXTRA_QUIZZES];
export const ALL_NOTES = [...STUDY_NOTES, ...EXTRA_NOTES];
export const ALL_VIDEOS = [...VIDEO_LESSONS, ...EXTRA_VIDEOS];
export const ALL_LESSON_PLANS = TEACHER_LESSON_PLANS;
