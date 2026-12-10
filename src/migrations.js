// The schema's history, one numbered step at a time.
//
// The schema used to evolve by re-running a pile of idempotent ALTERs at every
// boot. It worked, but nothing recorded what had been applied: a database
// could not say which version it was, a failed boot could leave half of it
// done, and there was no place to put a change that is not "add a column if it
// is missing".
//
// Each migration has a stable id and an up() that runs once, inside a
// transaction, recorded in schema_migrations. The first one is the old
// additive block, kept verbatim so existing databases upgrade exactly as they
// did before. New changes append a new entry - never edit an applied one.
export const MIGRATIONS = [
  {
    id: '001-legacy-additive-columns',
    up(database, { addColumnIfMissing }) {
    // Bring older databases up to date without disturbing existing rows.
    addColumnIfMissing(database, 'users', 'status', "status TEXT NOT NULL DEFAULT 'active'");
    addColumnIfMissing(database, 'users', 'approved_at', 'approved_at TEXT');
    addColumnIfMissing(database, 'users', 'approved_by', 'approved_by INTEGER');
    database.exec('CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);');
    // Exam currency: 'current', 'retired' (it can no longer be sat) or
    // 'scheduled' (still takeable, but there is a last day). A retired exam is
    // study material for a certification nobody can take any more, and the site
    // has to say so next to the badge.
    addColumnIfMissing(database, 'exams', 'status', "status TEXT NOT NULL DEFAULT 'current'");
    addColumnIfMissing(database, 'exams', 'retires_on', 'retires_on TEXT');
    addColumnIfMissing(database, 'exams', 'successor', 'successor TEXT');
    // The vendor an exam belongs to. The pages group by it, so it is a fact on
    // the exam rather than a guess made from the exam code.
    addColumnIfMissing(database, 'exams', 'vendor', "vendor TEXT NOT NULL DEFAULT 'Other'");
    // The shape of the real exam, as the vendor publishes it: how many items,
    // how long, what kinds of item, and the scale the pass mark is on. The mock
    // is sized from these, so a mock is a rehearsal of the exam rather than a
    // practice set that happens to be about the same subject.
    addColumnIfMissing(database, 'exams', 'item_count', 'item_count INTEGER');
    addColumnIfMissing(database, 'exams', 'duration_minutes', 'duration_minutes INTEGER');
    addColumnIfMissing(database, 'exams', 'item_types', "item_types TEXT NOT NULL DEFAULT '[]'");
    addColumnIfMissing(database, 'exams', 'passing_scale', 'passing_scale INTEGER');
    addColumnIfMissing(database, 'exams', 'scenario_share', 'scenario_share REAL');
    // The in-progress state of a drawn mock, so a reload, a phone that killed
    // the tab, or a network blip costs the learner nothing. The drawn question
    // set was already stored; the answers and the flags were not, which is why
    // a refresh used to throw a half-sat 40-question mock away.
    addColumnIfMissing(database, 'practice_sessions', 'answers', "answers TEXT NOT NULL DEFAULT '{}'");
    addColumnIfMissing(database, 'practice_sessions', 'flagged', "flagged TEXT NOT NULL DEFAULT '[]'");
    // Seconds spent on each question, as { questionId: seconds }. The mock
    // review turns this into per-domain pacing: a score says what was wrong,
    // pacing says where the clock went, and only the second one tells a learner
    // to stop sinking four minutes into a one-minute question.
    addColumnIfMissing(database, 'practice_sessions', 'times', "times TEXT NOT NULL DEFAULT '{}'");
    // The referral credit that paid for this drawn mock, if any. The submit
    // transaction reads it: a sitting that was drawn on a credit was already
    // paid for exactly once, at draw time, and the free-quota check must not
    // bill it a second time by throwing the attempt away.
    addColumnIfMissing(database, 'practice_sessions', 'paid_credit_id', 'paid_credit_id INTEGER');
    addColumnIfMissing(database, 'exams', 'exam_url', 'exam_url TEXT');
    addColumnIfMissing(database, 'courses', 'workload_hours', 'workload_hours REAL');
    // The sliding idle timeout. Sessions die after three hours of inactivity
    // even though the cookie lives two weeks - the cookie is what the browser
    // remembers, the check is what keeps a shared or stolen tab from being a
    // standing unlocked key. Old rows have no value; reads fall back to
    // created_at so nobody is logged out by the migration itself.
    addColumnIfMissing(database, 'sessions', 'last_seen_at', 'last_seen_at TEXT');
    // What a lesson's walkthrough video is, so the page can name it instead of
    // showing an anonymous player.
    addColumnIfMissing(database, 'lessons', 'video_title', 'video_title TEXT');
    addColumnIfMissing(database, 'lessons', 'video_channel', 'video_channel TEXT');
    addColumnIfMissing(database, 'lessons', 'video_duration', 'video_duration INTEGER');
    addColumnIfMissing(database, 'lessons', 'source_key', 'source_key TEXT');
    // The exam-facing study notes for the lesson: the facts it is responsible
    // for, one per line, for revision.
    addColumnIfMissing(database, 'lessons', 'notes', 'notes TEXT');
    // A shared scenario booklet is a different product from a short case study:
    // the learner reads a multi-document pack first and then answers items that
    // can only be resolved from it. The columns are additive, so every existing
    // case study keeps kind 'case' and the old 30-minute default.
    addColumnIfMissing(database, 'case_studies', 'kind', "kind TEXT NOT NULL DEFAULT 'case'");
    addColumnIfMissing(database, 'case_studies', 'intro', "intro TEXT NOT NULL DEFAULT ''");
    addColumnIfMissing(database, 'case_studies', 'pass_pct', 'pass_pct INTEGER NOT NULL DEFAULT 70');
    addColumnIfMissing(database, 'case_studies', 'default_minutes', 'default_minutes INTEGER NOT NULL DEFAULT 30');
    // What kind of activity a row is. 'activity' is ordinary study time; the
    // other kinds are the streak freeze and the freeze that was earned, which
    // are not study time and must not count as such.
    addColumnIfMissing(database, 'activity', 'kind', "kind TEXT NOT NULL DEFAULT 'activity'");
    addColumnIfMissing(database, 'user_prefs', 'dashboard_widgets', 'dashboard_widgets TEXT');
    // The design direction the user chose (pro, campus, arcade, balance, zen, studio).
    // Saved on the profile so the choice follows the account, not the browser.
    addColumnIfMissing(database, 'user_prefs', 'design', "design TEXT NOT NULL DEFAULT 'studio'");
    addColumnIfMissing(database, 'user_prefs', 'time_accommodation', "time_accommodation TEXT NOT NULL DEFAULT 'none'");
    addColumnIfMissing(database, 'flashcard_reviews', 'level', 'level INTEGER NOT NULL DEFAULT 0');
    addColumnIfMissing(database, 'flashcard_reviews', 'reps', 'reps INTEGER NOT NULL DEFAULT 0');
    // Whether a graded run was an untimed practice set or a timed mock. Only a
    // mock carries a readiness verdict.
    addColumnIfMissing(database, 'practice_attempts', 'kind', "kind TEXT NOT NULL DEFAULT 'practice'");
    // The index is created here rather than in the schema: on an existing
    // database the column is added by the line above, and an index that names
    // it cannot be created before the column exists.
    database.exec('CREATE INDEX IF NOT EXISTS idx_practice_attempts_mock ON practice_attempts(user_id, kind, exam_id);');
    addColumnIfMissing(database, 'flashcard_reviews', 'due_at', 'due_at TEXT');
    // The SM-2 state of a card. The old ladder kept only a level; these keep the
    // interval and the ease factor that decide the next one, so a card the
    // learner finds easy stretches out instead of climbing the same rungs as a
    // card they keep forgetting. Existing rows start from the ladder's level.
    addColumnIfMissing(database, 'flashcard_reviews', 'ease_factor', 'ease_factor REAL NOT NULL DEFAULT 2.5');
    addColumnIfMissing(database, 'flashcard_reviews', 'interval_days', 'interval_days REAL NOT NULL DEFAULT 0');
    addColumnIfMissing(database, 'flashcard_reviews', 'repetitions', 'repetitions INTEGER NOT NULL DEFAULT 0');
    database.exec('CREATE INDEX IF NOT EXISTS idx_fc_reviews_due ON flashcard_reviews(user_id, due_at);');

    // Question difficulty (1 = recall, 5 = expert). Drives difficulty-based
    // question selection, so older rows default to the middle of the range.
    addColumnIfMissing(database, 'questions', 'difficulty', 'difficulty INTEGER NOT NULL DEFAULT 3');
    database.exec('CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON questions(difficulty);');

    // The indexes the read model was missing. Each of these is a query the
    // pages run on every request: the cards of one exam, a learner's attempts
    // in order, their completed lessons, the courses of one exam, and the
    // expired sessions the sweeper has to clear.
    database.exec('CREATE INDEX IF NOT EXISTS idx_flashcards_exam ON flashcards(exam_id);');
    database.exec('CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user_created ON quiz_attempts(user_id, created_at);');
    database.exec('CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_completed ON lesson_progress(user_id, completed);');
    database.exec('CREATE INDEX IF NOT EXISTS idx_courses_exam ON courses(exam_id);');
    database.exec('CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);');
    database.exec('CREATE INDEX IF NOT EXISTS idx_questions_lesson ON questions(lesson_id);');
    database.exec('CREATE INDEX IF NOT EXISTS idx_lessons_module ON lessons(module_id);');

    // Per-option reasoning: a JSON array aligned with "options", one reason per
    // option, so a learner can see why each wrong option is wrong and not just the
    // one line stored in "explanation". Empty for content authored without it.
    addColumnIfMissing(database, 'questions', 'option_reasons', "option_reasons TEXT NOT NULL DEFAULT '[]'");

    // Whether a question has more than one correct option. The real exams
    // include "select TWO" items; a bank that only has single-select questions
    // does not rehearse them. The column is additive: an empty list means the
    // question is single-select and correct_index is the answer.
    addColumnIfMissing(database, 'questions', 'correct_indices', "correct_indices TEXT NOT NULL DEFAULT '[]'");

    // Interview preparation for a lesson: a JSON array of { q, a, why }. The app is
    // meant to serve exam candidates AND interview candidates from one place, so the
    // questions a hiring manager actually asks live beside the exam content.
    addColumnIfMissing(database, 'lessons', 'interview', "interview TEXT NOT NULL DEFAULT '[]'");

    // Account recovery / verification / lockout state.
    addColumnIfMissing(database, 'users', 'email_verified_at', 'email_verified_at TEXT');
    addColumnIfMissing(database, 'users', 'password_changed_at', 'password_changed_at TEXT');
    addColumnIfMissing(database, 'users', 'failed_logins', 'failed_logins INTEGER NOT NULL DEFAULT 0');
    addColumnIfMissing(database, 'users', 'locked_until', 'locked_until TEXT');
    // PAYMENTS, 2026-10-28. Three defects fixed in one migration, all of them
    // about an order being able to lie about money.
    //
    // 1. A referral credit was CONSUMED when the order was created, so an order
    //    that was never paid destroyed money the learner had already earned.
    //    `reserved_order_id` holds the credit for the order that asked for it:
    //    it is still unspent, it cannot be spent twice, and cancelling the
    //    order hands it straight back.
    addColumnIfMissing(database, 'referral_credits', 'reserved_order_id', 'reserved_order_id INTEGER');
    database.exec('CREATE INDEX IF NOT EXISTS idx_referral_credits_reserved ON referral_credits(reserved_order_id, consumed_at);');
    // 2. `external_id` was doing two jobs - the provider's payment id AND the
    //    referral code that brought the order in. Those are different facts
    //    with different lifetimes, and a provider that issued a payment id
    //    would have overwritten the attribution. The referral facts move to
    //    their own columns; `external_id` keeps its history untouched.
    addColumnIfMissing(database, 'orders', 'referral_code', 'referral_code TEXT');
    addColumnIfMissing(database, 'orders', 'provider', 'provider TEXT');
    addColumnIfMissing(database, 'orders', 'provider_payment_id', 'provider_payment_id TEXT');
    addColumnIfMissing(database, 'orders', 'provider_session_id', 'provider_session_id TEXT');
    addColumnIfMissing(database, 'orders', 'provider_event_id', 'provider_event_id TEXT');
    // 3. The discount a learner was actually charged was not stored on the
    //    order, so the first-purchase rate was recorded at ORDER CREATION - an
    //    abandoned order spent the one-time rate. The order now carries what
    //    was charged, and the rate is recorded when the order is paid.
    addColumnIfMissing(database, 'orders', 'discount_minor', 'discount_minor INTEGER NOT NULL DEFAULT 0');
    addColumnIfMissing(database, 'orders', 'discount_percent', 'discount_percent INTEGER NOT NULL DEFAULT 0');
    // Student pricing: the learner's verified student status and the discount
    // they drew (Band A draws 25-50% once, stable forever; Band B/C get 10%).
    addColumnIfMissing(database, 'users', 'is_student', "is_student INTEGER NOT NULL DEFAULT 0");
    addColumnIfMissing(database, 'users', 'student_discount_pct', 'student_discount_pct INTEGER');
    addColumnIfMissing(database, 'users', 'student_verified_at', 'student_verified_at TEXT');
    addColumnIfMissing(database, 'orders', 'discount_kind', "discount_kind TEXT");
    // Backfill the attribution column from the history that is already in
    // `external_id`. Existing rows keep the old value as history; only the new
    // column is filled, and only where the old value unambiguously is a code.
    database.exec(
      `UPDATE orders SET referral_code = substr(external_id, 5)
        WHERE referral_code IS NULL AND external_id LIKE 'ref:%' AND length(external_id) > 4;`,
    );

    // Question topic metadata: the exam domain a question assesses. Derived
    // from the owning lesson's source_key (the domain key), so a question's
    // topic is a fact the database carries rather than something re-derived by
    // reading prose every time. Backfilled from the lesson for existing rows.
    addColumnIfMissing(database, 'questions', 'topic', 'topic TEXT');
    database.exec(
      `UPDATE questions SET topic = (SELECT l.source_key FROM lessons l WHERE l.id = questions.lesson_id)
        WHERE topic IS NULL`,
    );

    // Housekeeping: drop spent rows so the tables cannot grow without bound.
    database.exec("DELETE FROM auth_tokens WHERE expires_at < datetime('now') OR used_at IS NOT NULL;");
    database.exec('DELETE FROM rate_counters WHERE reset_at < ' + Date.now() + ';');
    database.exec("DELETE FROM sessions WHERE expires_at < datetime('now');");
    // The event stream is product history, not a log: keep thirteen months.
    database.exec("DELETE FROM events WHERE created_at < datetime('now', '-395 days');");

    // Backfill the ledger from the history already on `orders`. Idempotent:
    // only orders that lack a 'created' event are inserted, so repeated boots
    // add nothing.
    database.exec(
      `INSERT INTO order_events(order_id, type, created_at)
        SELECT id, 'created', COALESCE(created_at, datetime('now')) FROM orders
        WHERE NOT EXISTS (SELECT 1 FROM order_events oe WHERE oe.order_id = orders.id AND oe.type = 'created')`,
    );
    },
  },
  {
    id: '002-density-pref',
    up(database, { addColumnIfMissing }) {
      // Density (comfortable/compact) is a reading-comfort preference saved with
      // the other appearance choices in user_prefs, so it follows the account
      // across devices like theme and design do.
      addColumnIfMissing(database, 'user_prefs', 'density', "density TEXT NOT NULL DEFAULT 'comfortable'");
    },
  },
  {
    id: '003-font-pref',
    up(database, { addColumnIfMissing }) {
      // Reading voice (sans / serif / readable), saved with the other
      // appearance choices so it follows the account. System font stacks
      // only: no webfont to download, license, or wait for.
      addColumnIfMissing(database, 'user_prefs', 'font', "font TEXT NOT NULL DEFAULT 'sans'");
    },
  },
];
