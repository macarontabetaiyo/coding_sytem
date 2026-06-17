import datetime
import hashlib
import random
from flask import Flask, jsonify, render_template

app = Flask(__name__)

# 12星座の定義 (ID, 和名, 英名, 日付範囲, SVGパス簡易表現やアイコン用)
ZODIAC_SIGNS = {
    "aries": {"id": "aries", "name": "牡羊座", "english": "Aries", "period": "3/21 - 4/19", "element": "火"},
    "taurus": {"id": "taurus", "name": "牡牛座", "english": "Taurus", "period": "4/20 - 5/20", "element": "地"},
    "gemini": {"id": "gemini", "name": "双子座", "english": "Gemini", "period": "5/21 - 6/21", "element": "風"},
    "cancer": {"id": "cancer", "name": "蟹座", "english": "Cancer", "period": "6/22 - 7/22", "element": "水"},
    "leo": {"id": "leo", "name": "獅子座", "english": "Leo", "period": "7/23 - 8/22", "element": "火"},
    "virgo": {"id": "virgo", "name": "乙女座", "english": "Virgo", "period": "8/23 - 9/22", "element": "地"},
    "libra": {"id": "libra", "name": "天秤座", "english": "Libra", "period": "9/23 - 10/23", "element": "風"},
    "scorpio": {"id": "scorpio", "name": "蠍座", "english": "Scorpio", "period": "10/24 - 11/22", "element": "水"},
    "sagittarius": {"id": "sagittarius", "name": "射手座", "english": "Sagittarius", "period": "11/23 - 12/21", "element": "火"},
    "capricorn": {"id": "capricorn", "name": "山羊座", "english": "Capricorn", "period": "12/22 - 1/19", "element": "地"},
    "aquarius": {"id": "aquarius", "name": "水瓶座", "english": "Aquarius", "period": "1/20 - 2/18", "element": "風"},
    "pisces": {"id": "pisces", "name": "魚座", "english": "Pisces", "period": "2/19 - 3/20", "element": "水"}
}

# 運勢テキストのマスターデータ
FORTUNE_TEXTS = {
    "general": {
        5: [
            "今日はエネルギーに満ちあふれ、何をやってもうまくいく最高の1日です。新しい挑戦を始める絶好の機会となるでしょう。",
            "直感が冴え渡り、あなたのアイデアが周囲から大絶賛される予感。自信を持って行動することが成功の鍵です。",
            "幸運の女神があなたに微笑んでいます。長年の努力が実を結び、素晴らしい成果を手にするチャンスが訪れます。"
        ],
        4: [
            "全体的にスムーズに進む充実した日です。周囲の協力も得られやすく、課題を解決できそうです。",
            "前向きな姿勢が吉を呼びます。少し高めの目標を設定しても、今日のあなたなら乗り越えられるでしょう。",
            "コミュニケーション運が好調です。人との会話の中に、未来を開く重要なヒントが隠されています。"
        ],
        3: [
            "平穏で落ち着いた1日になりそうです。焦らず、自分のペースを守って過ごすことで運気が安定します。",
            "バランスを意識することが大切な日。仕事とプライベート、心と体の調和を整える時間を作りましょう。",
            "小さな幸せに気づける日です。日常の些細な出来事に感謝することで、次の幸運へのステップとなります。"
        ],
        2: [
            "少し注意が必要な日。急いで決断するよりも、一度立ち止まって計画を見直すのが良いでしょう。",
            "気持ちが空回りしやすいかもしれません。無理をせず、今日はインプットや準備に専念するのが吉です。",
            "些細な誤解が生じやすい運気です。丁寧な言葉遣いと確認を怠らないことでトラブルを防げます。"
        ],
        1: [
            "エネルギーが低下気味の一日。無理をせず、心と体をゆっくり休めるセルフケアの日としましょう。",
            "予定通りに進まないことがあっても焦らないで。それは「少し休んで」という星からのメッセージです。",
            "今日は無理な冒険は避け、守りに徹するのが賢明です。お気に入りの音楽や香りで癒やされましょう。"
        ]
    },
    "love": {
        5: [
            "運命的な出会いや、関係の劇的な進展が期待できる日。あなたの魅力が最高潮に達しています。",
            "素真な気持ちを伝えることで、相手の心を強く動かせる日。情熱的な愛が育まれます。",
            "お互いの絆がより深まる素晴らしい日です。二人だけの特別な時間を計画すると吉。"
        ],
        4: [
            "良好な関係を築ける日。お互いにリラックスして、深い話を共有することができそうです。",
            "新しい出会いのチャンスが増える予感。笑顔と明るい挨拶が、素敵な縁を引き寄せます。",
            "パートナーの新たな魅力を発見できそうです。感謝の言葉を伝えることでさらに運気アップ。"
        ],
        3: [
            "現状維持が心地よい日です。派手なアプローチよりも、いつもの安心感を大切にしましょう。",
            "相手のペースを尊重することが成功の秘訣。聞き役に回ることで、好感度がアップします。",
            "ゆっくりと関係が育まれる時期。焦らずに、自然な距離感を保つのが吉です。"
        ],
        2: [
            "少し気持ちのすれ違いが起きやすい日。感情的にならず、一呼吸置いてから相手と接しましょう。",
            "自分の考えを押し付けがちになるかもしれません。相手の立場を思いやる心の余裕を持って。",
            "期待しすぎると寂しさを感じるかも。今日は自分自身の時間を楽しむのも一つの手です。"
        ],
        1: [
            "恋愛に関する不安や悩みが生じやすい日。無理に答えを出そうとせず、時間を置くことが解決への近道です。",
            "誤解を招きやすい時期。大切な連絡はシンプルかつ明確に行うよう心がけましょう。",
            "今は恋愛から少し距離を置き、趣味や自分磨きに集中すると運気が回復します。"
        ]
    },
    "work": {
        5: [
            "リーダーシップを発揮でき、重要なプロジェクトで大きな成果を上げられる輝かしい日です。",
            "集中力が極限まで高まり、複雑なタスクも驚くほどのスピードで片付けられます。",
            "あなたの提案が採用されたり、評価が急上昇したりするチャンス日。堂々と自己アピールを。"
        ],
        4: [
            "効率的に仕事をこなせる日。協力者にも恵まれ、チームワークが非常にスムーズに機能します。",
            "視野が広がり、新しいやり方や有益なアイデアが次々と浮かぶ日です。メモを忘れずに。",
            "これまでの努力が認められ、次のステップへの道が見えてくる好調な一日です。"
        ],
        3: [
            "ルーティンワークをコツコツこなすのに適した日。地道な作業がのちに大きな信頼へと繋がります。",
            "大きなトラブルもなく進む日。デスクの整理整頓をすると、さらに仕事の効率が上がります。",
            "一歩一歩着実に進めることで満足感を得られる日。タスクリストを作って整理しましょう。"
        ],
        2: [
            "ミスや忘れ物に注意したい日。ダブルチェックを徹底し、曖昧な指示はしっかりと確認しましょう。",
            "予定外の割り込みタスクで忙しくなりそうです。優先順位をつけて冷静に対処して。",
            "集中力が途切れやすいかもしれません。適度な休憩を挟みながら、ペース配分を意識して。"
        ],
        1: [
            "プレッシャーを感じやすい日。一人で抱え込まず、信頼できる同僚や上司に相談することが大切です。",
            "思ったような結果が出なくても落ち込まないで。今日は基礎固めや見直しのための日です。",
            "焦ると思わぬミスに繋がります。スピードよりも「正確さ」を重視して取り組みましょう。"
        ]
    },
    "money": {
        5: [
            "思いがけない臨時収入や、狙っていたアイテムをお得に手に入れられるなど、金運が絶好調です。",
            "将来のための投資や、価値ある自己投資をするのに最高の日です。お金が活発に循環します。",
            "買い物で大満足の選択ができる日。直感で「これだ」と感じたものは長く愛用できるでしょう。"
        ],
        4: [
            "収支のバランスが良く、お金に関する良い情報が手に入りやすい日です。知的な選択が吉。",
            "ちょっとしたご褒美を買うのに適した日。心が豊かになる出費は、さらなる金運を呼びます。",
            "無駄遣いを防ぎ、貯蓄や運用の良い計画が立てられる日。マネープランの見直しに最適です。"
        ],
        3: [
            "安定的でお金の出入りが穏やかな日です。予算を決めて行動することで計画通りに過ごせます。",
            "可もなく不可もない金運。無駄な衝動買いは避け、本当に必要なものにお金を使いましょう。",
            "ネットでの調べものが思わぬ節約術やお得情報の発見に繋がりそうです。"
        ],
        2: [
            "お財布の紐が緩みがちな日。「セール」や「限定」という言葉に惑わされず、一晩考えてから購入を。",
            "予想外の小さな出費が重なる可能性があります。家計簿などをチェックして管理を意識して。",
            "お金の貸し借りや、甘い儲け話には十分注意してください。今日は見送るのが賢明です。"
        ],
        1: [
            "金運が低迷しているため、大きな買い物や契約事は避けた方が無難です。財布の管理は厳重に。",
            "なんとなく使ってしまう「使途不明金」が増えやすい日。キャッシュレス決済も慎重に扱いましょう。",
            "今日はお金を使うことよりも、家にあるものを整理して有効活用することを楽しむと運気が好転します。"
        ]
    }
}

LUCKY_COLORS = [
    {"name": "サンゴールド", "hex": "#FFD700", "desc": "自信と輝きを与える黄金色"},
    {"name": "ミッドナイトブルー", "hex": "#191970", "desc": "深い知性と落ち着きをもたらす紺青"},
    {"name": "ローズクォーツ", "hex": "#F7CAC9", "desc": "愛と優しさを育む淡いピンク"},
    {"name": "エメラルドグリーン", "hex": "#50C878", "desc": "癒やしと成長を促す深緑"},
    {"name": "アメジストパープル", "hex": "#9966CC", "desc": "直感力と精神性を高める高貴な紫"},
    {"name": "シナモンオレンジ", "hex": "#D2691E", "desc": "活気と親しみやすさを呼ぶ温かな橙"},
    {"name": "アクアマリンブルー", "hex": "#7FFFD4", "desc": "澄んだ心と調和をもたらす水色"},
    {"name": "ルビーレッド", "hex": "#E0115F", "desc": "情熱と行動力を引き出す情熱的な赤"},
    {"name": "スノーホワイト", "hex": "#FFFFFF", "desc": "心を浄化し新たな始まりを告げる白"},
    {"name": "チャコールグレー", "hex": "#36454F", "desc": "信頼感とブレない強さをサポートする灰色"}
]

LUCKY_ITEMS = [
    {"name": "お気に入りの小説", "desc": "新しい価値観やインスピレーションを与えてくれます。"},
    {"name": "アロマキャンドル", "desc": "リラックス効果で乱れたエネルギーを整えます。"},
    {"name": "シルバーのリング", "desc": "邪気を払い、良い直感を引き寄せます。"},
    {"name": "レザーのブックカバー", "desc": "物事を丁寧に取り扱う姿勢が運気を上げます。"},
    {"name": "ハーブティー", "desc": "体の中から浄化し、すっきりとした思考をもたらします。"},
    {"name": "ヴィンテージ風の万年筆", "desc": "手書きで書く言葉が、夢の実現を加速させます。"},
    {"name": "ミントのタブレット", "desc": "気分転換と喉の活性化で、発言力が高まります。"},
    {"name": "ガラスのサンキャッチャー", "desc": "光を取り込むことで、室内の運気を活性化します。"},
    {"name": "歩きやすいスニーカー", "desc": "フットワークの軽さが、新たな幸運の場へ運んでくれます。"},
    {"name": "ハンドクリーム", "desc": "手のケアを怠らないことで、良いご縁を掴みやすくなります。"}
]

def generate_fortune_for_sign(sign_id, date_str):
    """
    特定の日付と星座IDに対して、一意で一貫した運勢データを生成する。
    """
    # 決定的なシード値を作成する（日付 + 星座ID）
    seed_str = f"{date_str}-{sign_id}"
    # ハッシュ値を使ってシードに変換
    seed_val = int(hashlib.md5(seed_str.encode("utf-8")).hexdigest(), 16) % (2**32)
    
    # ローカルな乱数生成器を作成（スレッドセーフ）
    rng = random.Random(seed_val)
    
    # 各運勢の星の数を決定（20%ずつの確率ではなく、若干高めの運勢が出やすいように分布を調整）
    # 5つ星: 15%, 4つ星: 35%, 3つ星: 35%, 2つ星: 10%, 1つ星: 5%
    stars_choices = [5, 4, 3, 2, 1]
    stars_weights = [15, 35, 35, 10, 5]
    
    general_stars = rng.choices(stars_choices, weights=stars_weights)[0]
    love_stars = rng.choices(stars_choices, weights=stars_weights)[0]
    work_stars = rng.choices(stars_choices, weights=stars_weights)[0]
    money_stars = rng.choices(stars_choices, weights=stars_weights)[0]
    
    # テキストの選択
    general_desc = rng.choice(FORTUNE_TEXTS["general"][general_stars])
    love_desc = rng.choice(FORTUNE_TEXTS["love"][love_stars])
    work_desc = rng.choice(FORTUNE_TEXTS["work"][work_stars])
    money_desc = rng.choice(FORTUNE_TEXTS["money"][money_stars])
    
    # ラッキー要素の選択
    lucky_color = rng.choice(LUCKY_COLORS)
    lucky_item = rng.choice(LUCKY_ITEMS)
    lucky_number = rng.randint(1, 99)
    
    # 総合ランキング用のスコア算出（星の数の合計）
    total_stars = general_stars + love_stars + work_stars + money_stars
    
    return {
        "zodiac": ZODIAC_SIGNS[sign_id],
        "date": date_str,
        "overall_stars": general_stars,
        "overall_desc": general_desc,
        "love_stars": love_stars,
        "love_desc": love_desc,
        "work_stars": work_stars,
        "work_desc": work_desc,
        "money_stars": money_stars,
        "money_desc": money_desc,
        "lucky_color": lucky_color,
        "lucky_item": lucky_item,
        "lucky_number": lucky_number,
        "total_stars": total_stars
    }

@app.route("/")
def index():
    """メインページを表示"""
    return render_template("index.html")

@app.route("/api/zodiacs")
def get_zodiacs():
    """12星座の一覧を返す"""
    return jsonify(list(ZODIAC_SIGNS.values()))

@app.route("/api/fortune/<sign_id>")
def get_fortune(sign_id):
    """特定の星座の今日の運勢を返す"""
    if sign_id not in ZODIAC_SIGNS:
        return jsonify({"error": "Invalid zodiac sign"}), 400
    
    # 今日の日付（YYYY-MM-DD）を取得
    today_str = datetime.date.today().strftime("%Y-%m-%d")
    fortune = generate_fortune_for_sign(sign_id, today_str)
    return jsonify(fortune)

@app.route("/api/ranking")
def get_ranking():
    """今日の運勢ランキング（12星座分）を返す"""
    today_str = datetime.date.today().strftime("%Y-%m-%d")
    rankings = []
    
    for sign_id in ZODIAC_SIGNS:
        f = generate_fortune_for_sign(sign_id, today_str)
        rankings.append({
            "id": sign_id,
            "name": f["zodiac"]["name"],
            "english": f["zodiac"]["english"],
            "total_stars": f["total_stars"],
            "overall_stars": f["overall_stars"]
        })
    
    # 星の合計値で降順ソート。同点の場合は星座ID順（決定性維持のため）
    rankings.sort(key=lambda x: (x["total_stars"], x["overall_stars"], x["id"]), reverse=True)
    
    # 順位を追加
    for idx, item in enumerate(rankings):
        item["rank"] = idx + 1
        
    return jsonify(rankings)

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
