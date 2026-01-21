from database_main import get_connection

def init_rlhf_tables():
    conn = get_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS rlhf_generations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            prompt TEXT NOT NULL,
            answer_1 TEXT NOT NULL,
            answer_2 TEXT NOT NULL,
            answer_3 TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.execute("""
        CREATE TABLE IF NOT EXISTS rlhf_feedback (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            generation_id INTEGER,
            rank_1 INTEGER,
            rank_2 INTEGER,
            rank_3 INTEGER,
            reward_1 REAL,
            reward_2 REAL,
            reward_3 REAL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()


def save_generation(prompt, answers):
    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO rlhf_generations (prompt, answer_1, answer_2, answer_3)
        VALUES (?, ?, ?, ?)
    """, (prompt, answers[0], answers[1], answers[2]))

    conn.commit()
    gen_id = cur.lastrowid
    conn.close()
    return gen_id


def save_feedback(data):
    conn = get_connection()
    conn.execute("""
        INSERT INTO rlhf_feedback (
            generation_id,
            rank_1, rank_2, rank_3,
            reward_1, reward_2, reward_3
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
    """, (
        data["generation_id"],
        data["rank_1"], data["rank_2"], data["rank_3"],
        data["reward_1"], data["reward_2"], data["reward_3"]
    ))

    conn.commit()
    conn.close()