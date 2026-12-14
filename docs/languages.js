// Shared by the static lab and the Node reporter. Keys are stable across locales.
const keys = [
  'language','title','intro','rejected','double','offline','run','broken','fixed',
  'save','saved','retry','waiting','requests','records','tips','check','lock','retain',
  'report','mobile','desktop','images','names','errors','passed','failed','skip','again','guide','demo'
]

const rows = {
  en: [
    'English','Can you trust a green checkmark?','Run the same action against two versions of a form. Watch what the server actually saves.',
    'Server error','Double click','Offline','Run experiment','Broken','Fixed','Save','Saved','Could not save. Try again.','Ready','Requests','Records',
    'How to fix it','Check the response before showing success.','Lock submit while a request is pending. Deduplicate writes on the server.','Keep the draft and offer a retry when the connection returns.',
    'Test report','Mobile layout','Desktop layout','Images','Button names','Page errors','Passed','Failed','Skipped','Run again','Quick start','Interactive lab'
  ],
  tr: [
    'Türkçe','Yeşil onay işaretine güvenebilir misin?','Aynı işlemi formun iki sürümünde dene. Sunucunun gerçekten kaç kayıt oluşturduğunu gör.',
    'Sunucu hatası','Çift tıklama','Çevrimdışı','Deneyi başlat','Hatalı','Düzeltilmiş','Kaydet','Kaydedildi','Kaydedilemedi. Tekrar dene.','Hazır','İstek','Kayıt',
    'Nasıl düzeltilir?','Başarı mesajını göstermeden önce sunucu yanıtını kontrol et.','İstek sürerken gönderimi kilitle. Sunucuda yinelenen kayıtları önle.','Taslağı koru ve bağlantı döndüğünde yeniden deneme seçeneği sun.',
    'Test raporu','Mobil görünüm','Masaüstü görünümü','Görseller','Düğme adları','Sayfa hataları','Geçti','Başarısız','Atlandı','Tekrar dene','Hızlı başlangıç','İnteraktif laboratuvar'
  ],
  de: [
    'Deutsch','Kannst du einem grünen Haken vertrauen?','Teste dieselbe Aktion mit zwei Formularversionen. Prüfe, was der Server wirklich speichert.',
    'Serverfehler','Doppelklick','Offline','Test starten','Fehlerhaft','Korrigiert','Speichern','Gespeichert','Speichern fehlgeschlagen. Erneut versuchen.','Bereit','Anfragen','Datensätze',
    'Lösung','Prüfe die Antwort, bevor du Erfolg meldest.','Sperre den Button während der Anfrage. Verhindere Duplikate auf dem Server.','Behalte den Entwurf und ermögliche bei erneuter Verbindung einen neuen Versuch.',
    'Testbericht','Mobilansicht','Desktopansicht','Bilder','Schaltflächennamen','Seitenfehler','Bestanden','Fehlgeschlagen','Übersprungen','Wiederholen','Schnellstart','Interaktives Labor'
  ],
  es: [
    'Español','¿Puedes fiarte de una marca verde?','Prueba la misma acción en dos versiones del formulario. Comprueba qué guarda el servidor.',
    'Error del servidor','Doble clic','Sin conexión','Iniciar prueba','Con errores','Corregida','Guardar','Guardado','No se pudo guardar. Vuelve a intentarlo.','Listo','Solicitudes','Registros',
    'Cómo solucionarlo','Comprueba la respuesta antes de confirmar el éxito.','Bloquea el envío mientras haya una solicitud pendiente. Evita duplicados en el servidor.','Conserva el borrador y permite reintentar al recuperar la conexión.',
    'Informe de pruebas','Vista móvil','Vista de escritorio','Imágenes','Nombres de botones','Errores de página','Superada','Fallida','Omitida','Repetir','Inicio rápido','Laboratorio interactivo'
  ],
  fr: [
    'Français','Peut-on se fier à une coche verte ?','Testez la même action sur deux versions du formulaire. Vérifiez ce que le serveur enregistre.',
    'Erreur serveur','Double clic','Hors ligne','Lancer le test','Avec erreur','Corrigée','Enregistrer','Enregistré','Échec de l’enregistrement. Réessayez.','Prêt','Requêtes','Enregistrements',
    'Solution','Vérifiez la réponse avant de confirmer la réussite.','Bloquez les envois en cours et évitez les doublons sur le serveur.','Conservez le brouillon et proposez un nouvel essai au retour de la connexion.',
    'Rapport de test','Vue mobile','Vue ordinateur','Images','Noms des boutons','Erreurs de page','Réussi','Échec','Ignoré','Relancer','Démarrage rapide','Laboratoire interactif'
  ],
  pt: [
    'Português','Dá para confiar no sinal verde?','Teste a mesma ação em duas versões do formulário. Veja o que o servidor realmente salva.',
    'Erro do servidor','Clique duplo','Sem conexão','Iniciar teste','Com falha','Corrigida','Salvar','Salvo','Não foi possível salvar. Tente novamente.','Pronto','Solicitações','Registros',
    'Como corrigir','Verifique a resposta antes de confirmar o sucesso.','Bloqueie o envio durante a solicitação. Evite registros duplicados no servidor.','Mantenha o rascunho e permita uma nova tentativa quando a conexão voltar.',
    'Relatório de testes','Layout móvel','Layout desktop','Imagens','Nomes dos botões','Erros da página','Aprovado','Falhou','Ignorado','Repetir','Início rápido','Laboratório interativo'
  ],
  ru: [
    'Русский','Можно ли доверять зелёной галочке?','Выполните одно действие в двух версиях формы. Проверьте, что сервер действительно сохранил.',
    'Ошибка сервера','Двойной клик','Без сети','Запустить тест','С ошибкой','Исправлено','Сохранить','Сохранено','Сохранить не удалось. Повторите попытку.','Готово','Запросы','Записи',
    'Как исправить','Проверьте ответ сервера перед сообщением об успехе.','Блокируйте отправку до получения ответа. Исключите дубли на сервере.','Сохраните черновик и предложите повторить попытку после восстановления связи.',
    'Отчёт о тестах','Мобильная версия','Версия для ПК','Изображения','Названия кнопок','Ошибки страницы','Пройдено','Ошибка','Пропущено','Повторить','Быстрый старт','Интерактивная лаборатория'
  ],
  ja: [
    '日本語','緑のチェックマークを信じていい？','2つのフォームで同じ操作を試し、実際にサーバーに保存された件数を確認しましょう。',
    'サーバーエラー','ダブルクリック','オフライン','テストを実行','修正前','修正後','保存','保存しました','保存できません。再試行してください。','準備完了','リクエスト','保存件数',
    '修正方法','成功を表示する前にレスポンスを確認します。','通信中は送信を無効にし、サーバー側で重複を防ぎます。','下書きを残し、接続が戻ったら再試行できるようにします。',
    'テスト結果','モバイル表示','デスクトップ表示','画像','ボタン名','ページエラー','合格','失敗','スキップ','再実行','クイックスタート','体験ラボ'
  ],
  zh: [
    '简体中文','绿色对勾真的可信吗？','在两个版本的表单上执行相同操作，看看服务器实际保存了多少条记录。',
    '服务器错误','双击','离线','开始实验','有缺陷','已修复','保存','已保存','保存失败，请重试。','就绪','请求数','记录数',
    '修复方法','显示成功提示前先检查服务器响应。','等待响应时禁用提交按钮，并在服务器端防止重复写入。','保留草稿，网络恢复后允许重试。',
    '测试报告','移动端布局','桌面端布局','图片','按钮名称','页面错误','通过','失败','已跳过','重新运行','快速入门','交互实验室'
  ],
  ar: [
    'العربية','هل يمكنك الوثوق بعلامة النجاح الخضراء؟','جرّب الإجراء نفسه على نسختين من النموذج وتحقق مما يحفظه الخادم فعلاً.',
    'خطأ الخادم','نقر مزدوج','دون اتصال','ابدأ التجربة','قبل الإصلاح','بعد الإصلاح','حفظ','تم الحفظ','تعذّر الحفظ. حاول مجدداً.','جاهز','الطلبات','السجلات',
    'طريقة الإصلاح','تحقق من استجابة الخادم قبل عرض رسالة النجاح.','عطّل الإرسال أثناء انتظار الرد وامنع تكرار السجلات على الخادم.','احتفظ بالمسودة وأتح إعادة المحاولة عند عودة الاتصال.',
    'تقرير الاختبار','عرض الهاتف','عرض الحاسوب','الصور','أسماء الأزرار','أخطاء الصفحة','نجح','فشل','تم التخطي','إعادة التجربة','بدء سريع','مختبر تفاعلي'
  ]
}

globalThis.byoaLanguages = Object.fromEntries(Object.entries(rows).map(([code, values]) => {
  if (values.length !== keys.length) throw Error('Invalid locale: ' + code)
  return [code, Object.fromEntries(keys.map((key, i) => [key, values[i]]))]
}))
