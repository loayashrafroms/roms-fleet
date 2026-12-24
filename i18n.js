/* ROMS Fleet — Arabic. English stays the source text in app.js; this file translates what is shown.
   To change a word, edit it here. Also loaded by sw.js so notifications arrive in Arabic. */
(function (G) {
  'use strict';
  const D = {
    // tabs, header
    'Overview': 'الرئيسية', 'Units': 'المركبات', 'Alerts': 'التنبيهات', 'Follow-ups': 'المتابعات', 'Admin': 'الإدارة', 'Settings': 'الإعدادات', 'Language': 'اللغة', 'Sign out of ROMS Fleet on this phone?': 'تسجّل الخروج من ROMS Fleet على هذا الموبايل؟',
    'Good morning': 'صباح الخير', 'Good afternoon': 'مساء الخير', 'Good evening': 'مساء الخير', 'Working late': 'مساء الخير',
    'Loading fleet': 'جاري تحميل الأسطول', 'Offline': 'بدون إنترنت', 'saved data': 'بيانات محفوظة', 'Fleet Status': 'حالة الأسطول',
    'No internet connection': 'لا يوجد اتصال بالإنترنت', 'Check your Wi-Fi or mobile data.': 'راجع الواي فاي أو بيانات الموبايل.', 'Trying again by itself': 'بنحاول تاني لوحدنا', 'Connection is back': 'رجع الاتصال', 'Waiting for connection': 'في انتظار الاتصال', 'Connection restored': 'رجع الاتصال', 'Unable to connect to server': 'تعذر الاتصال بالخادم', 'Reconnecting': 'جاري إعادة الاتصال', 'Opening the app': 'جاري فتح التطبيق', 'Slow connection, still trying': 'الاتصال بطيء، لسه بنحاول', 'Back online': 'رجع الاتصال', 'Fleet data updated': 'تم تحديث بيانات الأسطول',
    'Showing saved data': 'بنعرض البيانات المحفوظة', "will update when you're back online": 'هتتحدث أول ما النت يرجع',
    'Updating ROMS Fleet': 'جاري تحديث ROMS Fleet', 'Getting the newest version': 'جاري تنزيل أحدث نسخة',
    // roles
    'Owner': 'المالك', 'Manager': 'مدير', 'Section Head': 'رئيس قسم', 'Supervisor': 'مشرف', 'Operation': 'تشغيل',
    // status
    'On Trip': 'في رحلة', 'RFR Open': 'طلب إصلاح', 'On Trip – RFR Open': 'في رحلة – طلب إصلاح مفتوح', 'On Trip (RFR)': 'في رحلة (طلب إصلاح)',
    'Garage': 'الجراج', 'In Garage': 'في الجراج', 'In Garage – Maintenance': 'في الجراج – صيانة', 'Idle': 'متوقف', 'Idle – No WO': 'متوقف – بدون أمر شغل',
    'Service': 'خدمة', 'Other': 'أخرى', 'Open': 'مفتوح', 'Pending': 'معلّق', 'Planned': 'مخطط', 'Active': 'نشط', 'Assessed': 'تم الفحص',
    'Truck': 'جرار', 'Trailer': 'مقطورة', 'Trucks': 'جرارات', 'Trailers': 'مقطورات', 'trucks': 'جرار', 'trailers': 'مقطورة',
    // overview
    'TOTAL FLEET': 'إجمالي الأسطول', 'Total fleet': 'إجمالي الأسطول', 'ON TRIP': 'في رحلة', 'ON TRIP (RFR)': 'في رحلة (طلب إصلاح)', 'IN GARAGE': 'في الجراج', 'IDLE': 'متوقف', 'SERVICE': 'خدمة',
    'Availability': 'الجاهزية', 'Utilisation': 'التشغيل', 'Working now': 'شغال الآن', 'Key metrics': 'مؤشرات مهمة', 'Projects': 'المشاريع', 'Needs attention': 'محتاج انتباه', 'Nothing flagged': 'لا يوجد',
    'Units With Open RFR': 'مركبات عليها طلب إصلاح', 'Avg Days In Garage': 'متوسط أيام الجراج', 'Idle More Than 3 Days': 'متوقف أكثر من 3 أيام', 'Vehicles On 24H Rest': 'مركبات في راحة 24 ساعة',
    'Truck Availability': 'جاهزية الجرارات', 'Trailer Availability': 'جاهزية المقطورات', 'Longest Idle (trucks)': 'أطول توقف (جرارات)', 'Longest Idle Trucks': 'أطول توقف (جرارات)', 'Longest In Garage (trucks)': 'أطول مدة في الجراج (جرارات)',
    'active': 'نشط', 'RFR open': 'طلب إصلاح', 'maint.': 'صيانة', '24H rest': 'راحة 24 ساعة', 'util.': 'تشغيل', '24H Rest': 'راحة 24 ساعة', 'days': 'يوم', 'hours': 'ساعة',
    'Install ROMS Fleet': 'ثبّت ROMS Fleet', 'Add it to your home screen': 'ضيفه على الشاشة الرئيسية', 'Install': 'تثبيت', 'Install on iPhone': 'التثبيت على iPhone', 'Tap Share, then “Add to Home Screen”': 'اضغط Share ثم "Add to Home Screen"',
    // units
    'Unit, driver, WO, RFR…': 'مركبة، سائق، أمر شغل، طلب إصلاح…', 'All': 'الكل', 'All projects': 'كل المشاريع', 'No project': 'بدون مشروع', 'No units match': 'لا توجد مركبات مطابقة', 'No driver': 'بدون سائق', 'days in garage': 'يوم في الجراج',
    // alerts
    'For me': 'الخاصة بي', 'All changes': 'كل التغييرات', 'Garage & RFR': 'الجراج وطلبات الإصلاح', 'Started trip': 'بدأ رحلة', 'Went idle': 'بقى متوقف', 'Clear all': 'مسح الكل', 'No changes yet': 'لا توجد تغييرات',
    'Get these as phone notifications': 'استقبلها كإشعارات على الموبايل', 'Turn on notifications to be alerted when your trucks change status.': 'فعّل الإشعارات علشان يوصلك تنبيه لما حالة جراراتك تتغير.',
    'Turn on notifications': 'تفعيل الإشعارات', 'Nothing for you yet.': 'لا يوجد شيء لك حتى الآن.', 'Open ROMS Fleet in Chrome and install it to turn on notifications.': 'افتح ROMS Fleet من Chrome وثبّته علشان تفعّل الإشعارات.',
    'On iPhone, first add ROMS Fleet to your Home Screen (Share → Add to Home Screen), then open it from the icon.': 'على iPhone، ضيف ROMS Fleet للشاشة الرئيسية الأول (Share ثم Add to Home Screen)، وبعدين افتحه من الأيقونة.',
    'On iPhone: add ROMS Fleet to your Home Screen first, then open it from the icon.': 'على iPhone: ضيف ROMS Fleet للشاشة الرئيسية الأول، وبعدين افتحه من الأيقونة.',
    'You get changes on trucks with a follow-up, plus every change on trucks in your projects.': 'بيوصلك تغييرات الجرارات اللي عليها متابعة، وكل تغيير على جرارات مشاريعك.',
    'You get changes on trucks with a follow-up, plus trucks going Idle, or In Garage / RFR Open at الجراج.': 'بيوصلك تغييرات الجرارات اللي عليها متابعة، والجرارات اللي بتقف، أو اللي في الجراج / عليها طلب إصلاح في الجراج.',
    'You get changes on trucks with a follow-up, plus the trucks and projects you choose in Settings.': 'بيوصلك تغييرات الجرارات اللي عليها متابعة، والجرارات والمشاريع اللي بتختارها من الإعدادات.',
    'You get changes on trucks with a follow-up, follow-ups assigned to you, plus the trucks you watch in Settings.': 'بيوصلك تغييرات الجرارات اللي عليها متابعة، والمتابعات المسندة لك، والجرارات اللي بتراقبها من الإعدادات.',
    'You get changes on trucks with a follow-up.': 'بيوصلك تغييرات الجرارات اللي عليها متابعة.',
    'Follow-up': 'متابعة', 'Watched': 'تحت المراقبة', 'Followed project': 'مشروع متابَع', 'Your project': 'مشروعك', 'Time alert': 'تنبيه وقت',
    // follow-ups tab
    'Loading notes…': 'جاري تحميل الملاحظات…', 'My notifications': 'إشعاراتي', 'On for this phone': 'مفعّلة على هذا الموبايل', 'Off on this phone': 'متوقفة على هذا الموبايل', 'Turn off': 'إيقاف', 'Turn on': 'تفعيل', 'Send me a test notification': 'ابعتلي إشعار تجربة',
    'Trucks I watch': 'جرارات بأراقبها', 'Add a truck number…': 'اكتب رقم الجرار…', 'Watch': 'مراقبة', 'You’ll be notified about every status change on the trucks you add here.': 'هيوصلك إشعار بكل تغيير في حالة الجرارات اللي تضيفها هنا.',
    'Projects I follow': 'مشاريع بأتابعها', "Tap a project to follow it. You'll be notified about status changes on its trucks and trailers.": 'اضغط على المشروع لمتابعته، وهيوصلك إشعار بتغييرات حالة جراراته ومقطوراته.',
    'Tap a followed project or watched truck to choose which changes notify you.': 'اضغط على مشروع أو جرار بتتابعه علشان تختار التغييرات اللي توصلك.',
    'Time alerts': 'تنبيهات الوقت', 'Get told once when a truck stays stuck too long. Leave a box empty to turn that alert off.': 'يوصلك تنبيه مرة واحدة لو جرار اتأخر زيادة. سيب الخانة فاضية لإيقاف التنبيه.',
    'Idle for more than': 'متوقف أكثر من', 'In garage for more than': 'في الجراج أكثر من', 'RFR open (not in garage) for more than': 'طلب إصلاح مفتوح (خارج الجراج) أكثر من', 'All trucks': 'كل الجرارات', 'Only my watched trucks & followed projects': 'جراراتي ومشاريعي فقط', 'Save time alerts': 'حفظ تنبيهات الوقت',
    'Assigned to me': 'مسندة لي', 'Open follow-ups': 'متابعات مفتوحة', 'No open follow-ups.': 'لا توجد متابعات مفتوحة.', 'No open follow-ups. Add one from any truck’s page.': 'لا توجد متابعات مفتوحة. ضيف متابعة من صفحة أي جرار.',
    'Everyone is notified about status changes on trucks with a follow-up, until the follow-up is deleted.': 'الكل بيوصله إشعار بتغييرات الجرارات اللي عليها متابعة، لحد ما المتابعة تتمسح.',
    'Recent notes & done': 'آخر الملاحظات والمنتهي', 'Nothing yet': 'لا يوجد شيء', 'Note': 'ملاحظة', 'done': 'تم', 'Delete': 'حذف', 'Mark done': 'تم التنفيذ',
    'this truck': 'هذا الجرار', 'Notify me when this truck:': 'نبّهني لما الجرار ده:', 'Notify me when a truck or trailer in this project:': 'نبّهني لما جرار أو مقطورة في المشروع ده:',
    'Went to garage': 'دخل الجراج', 'RFR opened': 'اتفتح طلب إصلاح', 'Back on trip': 'رجع لرحلة', 'RFR': 'طلب إصلاح', 'Trip': 'رحلة', 'Problems only': 'المشاكل فقط', 'Everything': 'كل شيء', 'Save': 'حفظ', 'Saving…': 'جاري الحفظ…', 'Open truck page': 'افتح صفحة الجرار', 'Stop watching': 'إيقاف المراقبة', 'Stop following': 'إيقاف المتابعة', 'Cancel': 'إلغاء', 'Close': 'إغلاق',
    // unit page
    'Live location': 'الموقع المباشر', 'connecting…': 'جاري الاتصال…', 'No GPS signal for this unit': 'لا توجد إشارة GPS لهذه المركبة', 'Not found on ETIT': 'غير موجود على ETIT', 'Full map ›': 'الخريطة كاملة ‹', 'Parked': 'واقف', 'Stopped': 'واقف', 'engine on': 'المحرك شغال', 'Map could not load': 'الخريطة لم تفتح', 'Google Maps': 'خرائط Google',
    'Project': 'المشروع', 'Paired unit': 'المركبة المقترنة', 'Driver': 'السائق', 'Driver phone': 'موبايل السائق', 'Driver phones': 'موبايلات السائق', 'HR code': 'كود الموظف', 'Active WO': 'أمر الشغل الحالي', 'WO start': 'بداية أمر الشغل', 'Latest open RFR': 'آخر طلب إصلاح مفتوح', 'Days in garage': 'أيام في الجراج', 'Garage location': 'مكان الجراج', 'Last change': 'آخر تغيير',
    'No phone number in WYZ': 'لا يوجد رقم موبايل على WYZ', 'Notes & follow-ups': 'الملاحظات والمتابعات', 'Open RFRs': 'طلبات الإصلاح المفتوحة', 'Status history': 'سجل الحالة', 'Loading…': 'جاري التحميل…',
    'Assign to': 'إسناد إلى', 'No one (everyone sees it)': 'لا أحد (الكل يشوفها)', 'Due date': 'تاريخ الاستحقاق', 'A follow-up notifies everyone about every status change on this truck.': 'المتابعة بتبلّغ الكل بكل تغيير في حالة الجرار ده.', 'You can add notes to trucks in your projects only.': 'تقدر تضيف ملاحظات على جرارات مشاريعك فقط.',
    'No open or pending RFRs': 'لا توجد طلبات إصلاح مفتوحة', 'No recorded changes': 'لا توجد تغييرات مسجلة', 'No notes yet': 'لا توجد ملاحظات', "This unit isn't on the Fleet Status board.": 'المركبة دي مش موجودة في لوحة حالة الأسطول.', 'Call': 'اتصال', 'WhatsApp': 'واتساب', 'Copy number': 'نسخ الرقم', 'Copy the number': 'انسخ الرقم',
    'What’s wrong': 'الأعطال', 'Faults not received yet': 'لم تصل تفاصيل الأعطال بعد',
    // menu, login
    'Admin · users': 'الإدارة · المستخدمين', 'Sign out': 'تسجيل الخروج', 'Live fleet status from WYZ ROMS': 'حالة الأسطول المباشرة من WYZ ROMS', 'Sign in with your company Google account': 'سجّل الدخول بحساب Google الخاص بالشركة', 'Sign in (demo)': 'دخول (تجربة)', 'Could not reach Google sign-in. Check your connection.': 'تعذر الوصول لتسجيل دخول Google. تأكد من الاتصال.',
    // toasts
    'Number copied': 'تم نسخ الرقم', 'Copied': 'تم النسخ', 'Deleted': 'تم الحذف', 'Marked done': 'تم التنفيذ', 'Reopened': 'اتفتحت تاني', 'Follow-up added': 'تمت إضافة المتابعة', 'Note saved': 'تم حفظ الملاحظة', 'Write something first': 'اكتب حاجة الأول', 'Saved': 'تم الحفظ', 'Time alerts saved': 'تم حفظ تنبيهات الوقت', 'Pick at least one change': 'اختار تغيير واحد على الأقل',
    'Notifications are on': 'الإشعارات مفعّلة', 'Notifications are off on this phone': 'الإشعارات متوقفة على هذا الموبايل', 'Notifications cleared': 'تم مسح الإشعارات', 'Test sent — check your notifications': 'تم إرسال التجربة — راجع الإشعارات', 'This browser can’t show notifications': 'المتصفح ده لا يدعم الإشعارات', 'First add ROMS Fleet to your Home Screen, then open it from the icon': 'ضيف ROMS Fleet للشاشة الرئيسية الأول، وبعدين افتحه من الأيقونة', 'Notifications are blocked — allow them for ROMS Fleet in Settings': 'الإشعارات محظورة — اسمح بها لـ ROMS Fleet من الإعدادات',
    'Delete this note?': 'تحذف الملاحظة دي؟', 'Clear all your notifications?': 'تمسح كل إشعاراتك؟', 'Something went wrong': 'حصل خطأ', 'Failed to fetch': 'تعذر الاتصال بالخادم',
    // server messages
    'session expired, please sign in again': 'انتهت الجلسة، سجّل الدخول مرة أخرى', 'please sign in': 'سجّل الدخول من فضلك', 'access removed': 'تم إلغاء صلاحية الدخول', 'Your role cannot add notes': 'صلاحيتك لا تسمح بإضافة ملاحظات', 'You can only add notes to trucks in your projects': 'تقدر تضيف ملاحظات على جرارات مشاريعك فقط', 'Only the Owner and Managers can add follow-ups': 'المالك والمديرين فقط يقدروا يضيفوا متابعات', 'Only the Owner, Managers or the assigned person can close this follow-up': 'المالك أو المديرين أو الشخص المسند له فقط يقدر يقفل المتابعة', 'Only the author or the Owner can delete this note': 'صاحب الملاحظة أو المالك فقط يقدر يحذفها', 'Note not found': 'الملاحظة غير موجودة', 'ROMS Fleet notifications are on': 'إشعارات ROMS Fleet مفعّلة', 'You will get alerts here for your role.': 'هتوصلك هنا التنبيهات الخاصة بصلاحيتك.', 'New fleet updates — tap to view': 'تحديثات جديدة في الأسطول — اضغط للعرض',
    // admin
    'Owner only': 'للمالك فقط', 'Users': 'المستخدمين', 'Activity': 'النشاط', 'Broadcast': 'رسالة جماعية', 'Update': 'التحديث', 'Active today': 'نشط اليوم', 'Notifications on': 'الإشعارات مفعّلة', 'Old version': 'نسخة قديمة', 'old version': 'نسخة قديمة', '+ Add user': '+ إضافة مستخدم', 'Everyone': 'الكل', 'last seen first': 'الأحدث ظهورًا أولًا', 'Using the app now': 'يستخدم التطبيق الآن', 'Never opened the app': 'لم يفتح التطبيق', '🔔 on': '🔔 مفعّل', '🔕 off': '🔕 متوقف', 'app': 'تطبيق', 'browser': 'متصفح', 'Computer': 'كمبيوتر',
    'Missing driver': 'سائق ناقص', 'Not in the WYZ drivers list, or no phone number there. Fix it in WYZ and it clears by itself.': 'غير موجود في قائمة سائقين WYZ أو بدون رقم موبايل. عدّله في WYZ والعلامة هتختفي لوحدها.',
    'Edit user': 'تعديل مستخدم', 'Add user': 'إضافة مستخدم', 'Company email': 'إيميل الشركة', 'Name': 'الاسم', 'Full name': 'الاسم بالكامل', 'Role': 'الصلاحية', 'The Owner has full access and can’t be changed.': 'المالك له كل الصلاحيات ولا يمكن تغييره.', 'Last seen': 'آخر ظهور', 'Version': 'النسخة', 'Device unknown': 'جهاز غير معروف', '🔔 Notifications on': '🔔 الإشعارات مفعّلة', '🔕 Notifications off': '🔕 الإشعارات متوقفة', 'Sign out of all phones': 'تسجيل خروج من كل الموبايلات', 'Remove user': 'حذف المستخدم', 'User added': 'تمت إضافة المستخدم', 'User removed': 'تم حذف المستخدم', 'Pick at least one project for the Supervisor': 'اختار مشروع واحد على الأقل للمشرف',
    'Notes and follow-ups': 'ملاحظات ومتابعات', 'watches chosen trucks': 'يراقب جرارات يختارها', 'Notes': 'ملاحظات', 'Notes on own projects': 'ملاحظات على مشاريعه', 'notified about own projects': 'يوصله إشعارات مشاريعه', 'Notified about Idle trucks and trucks at الجراج': 'يوصله إشعارات الجرارات المتوقفة واللي في الجراج', 'no project notifications': 'بدون إشعارات المشاريع',
    'Sign-ins': 'تسجيلات الدخول', 'Search person, unit or text': 'ابحث عن شخص أو مركبة أو نص', 'Nothing matches': 'لا توجد نتائج', 'No activity yet. Everything people do in the app from now on shows up here.': 'لا يوجد نشاط حتى الآن. كل اللي بيحصل في التطبيق هيظهر هنا.',
    'note added': 'أضاف ملاحظة', 'note deleted': 'حذف ملاحظة', 'follow-up added': 'أضاف متابعة', 'follow-up closed': 'قفل متابعة', 'follow-up reopened': 'أعاد فتح متابعة', 'follow-up deleted': 'حذف متابعة', 'signed in': 'سجّل الدخول', 'user added': 'أضاف مستخدم', 'user changed': 'عدّل مستخدم', 'user removed': 'حذف مستخدم', 'user signed out': 'سجّل خروج مستخدم', 'broadcast sent': 'أرسل رسالة جماعية', 'force update': 'فرض التحديث',
    'Send to': 'إرسال إلى', 'A role': 'صلاحية', 'A project': 'مشروع', 'One person': 'شخص واحد', 'Choose a role…': 'اختار الصلاحية…', 'Choose a project…': 'اختار المشروع…', 'Choose a person…': 'اختار الشخص…', 'Title (optional)': 'العنوان (اختياري)', 'Write your message…': 'اكتب رسالتك…', 'Preview': 'معاينة', 'now': 'الآن', 'Your message shows here': 'رسالتك هتظهر هنا', 'Send now': 'إرسال الآن', 'Recently sent': 'آخر المرسل', 'Counting…': 'جاري الحساب…', 'Pick who should get it': 'اختار مين يستلمها', 'Nobody matches that choice': 'لا أحد يطابق الاختيار', 'Reaches': 'هتوصل إلى', 'person': 'شخص', 'people': 'شخص', 'with notifications on': 'إشعاراتهم مفعّلة',
    'Preparing the report…': 'جاري تجهيز التقرير…', 'Send': 'إرسال', 'Save image': 'حفظ الصورة', 'Copy text': 'نسخ النص', 'Image saved, text copied': 'الصورة اتحفظت والنص اتنسخ', 'Image saved': 'الصورة اتحفظت', 'Text copied. Paste it if WhatsApp left it out': 'النص اتنسخ. الصقه لو واتساب ما بعتوش', 'Could not open the share menu. Use Save image': 'قائمة المشاركة ما فتحتش. استخدم حفظ الصورة',
    'Most RFRs': 'الأكثر RFR', 'RFRs reported this year': 'RFR مسجّل السنة دي', 'Open now': 'مفتوح الآن', 'Last RFR': 'آخر RFR', 'Avg. to close': 'متوسط الإغلاق', 'Compared with the fleet': 'مقارنة بالأسطول', 'Average per truck': 'متوسط الشاحنة', 'Average per trailer': 'متوسط المقطورة', 'Stable': 'مستقر', 'Needs watching': 'تحت المتابعة', 'None': 'مفيش', 'Critical': 'حرج', 'Failure-free': 'بدون أعطال', 'Under 1 hour': 'أقل من ساعة',
    'Backup': 'النسخ', 'Every night all data is saved to your private Google Drive folder as a Google Sheet, CSV files and an SQL file. The last 30 nights and one for every month are kept.': 'كل ليلة كل البيانات بتتحفظ في فولدر خاص على Google Drive بتاعك: Google Sheet وملفات CSV وملف SQL. بنحتفظ بآخر 30 ليلة ونسخة من كل شهر.',
    'Last backup': 'آخر نسخة', 'Rows saved': 'صفوف محفوظة', 'Size': 'الحجم', 'Back up now': 'اعمل نسخة دلوقتي', 'Backing up…': 'جاري الحفظ…', 'Open the last backup in Google Drive': 'افتح آخر نسخة على Google Drive', 'Latest backups': 'آخر النسخ', 'Failed': 'فشلت', 'Working…': 'شغالة…', 'Starting…': 'بتبدأ…', 'Every night': 'كل ليلة', 'Second try': 'محاولة تانية', 'By hand': 'يدوي', 'Backup saved': 'النسخة اتحفظت', 'The backup failed': 'النسخة فشلت', 'Backup asked': 'طلب نسخة احتياطية', 'No backup last night': 'مفيش نسخة احتياطية امبارح', 'Open Admin, Backup and press Back up now.': 'افتح الإدارة، نسخ احتياطي، واضغط اعمل نسخة دلوقتي.',
    'Force update': 'فرض التحديث', 'Every phone drops its saved copy and reloads the newest version of ROMS Fleet. Phones with the app open do it within 2 minutes; others do it the next time they open it.': 'كل موبايل هيمسح النسخة المحفوظة ويحمّل أحدث نسخة. الموبايلات المفتوح عليها التطبيق خلال دقيقتين، والباقي أول ما يفتحوه.', 'Newest version': 'أحدث نسخة', 'On an old version': 'على نسخة قديمة', 'Last forced': 'آخر فرض', 'Force update all phones': 'تحديث كل الموبايلات', 'never': 'أبدًا', 'All phones will update within 2 minutes': 'كل الموبايلات هتتحدث خلال دقيقتين', 'Make every phone reload the newest version of ROMS Fleet?': 'تخلي كل الموبايلات تحمّل أحدث نسخة؟',
    // v18: approval, roles, dashboard
    'Waiting for approval': 'في انتظار الموافقة', 'Request declined': 'تم رفض الطلب', 'Your request was sent. ROMS Fleet opens here by itself as soon as it is approved.': 'طلبك اتبعت. ROMS Fleet هيفتح هنا لوحده أول ما تتم الموافقة.', 'Your request to use ROMS Fleet was declined. If this is a mistake, talk to the fleet team.': 'تم رفض طلبك لاستخدام ROMS Fleet. لو في خطأ، كلّم فريق الأسطول.',
    'Signed in with Google': 'تم الدخول بحساب Google', 'Request sent': 'تم إرسال الطلب', 'Check now': 'راجع الآن', 'Use another account': 'استخدم حساب تاني', 'You’re approved': 'تمت الموافقة', 'Opening ROMS Fleet…': 'جاري فتح ROMS Fleet…', 'Sign in again to send a new request.': 'سجّل الدخول مرة تانية لإرسال طلب جديد.', 'Not approved yet': 'لسه مفيش موافقة', 'Still declined': 'لسه مرفوض',
    'New access request': 'طلب دخول جديد', 'Access requests': 'طلبات الدخول', 'Approve': 'موافقة', 'Decline': 'رفض', 'Clear': 'مسح', 'Declined requests': 'الطلبات المرفوضة', 'not a company email': 'ليس إيميل الشركة', 'Approve request': 'الموافقة على الطلب', 'This is not a company email. Approve it only if you know this person.': 'ده مش إيميل الشركة. وافق فقط لو تعرف الشخص ده.', 'Approve and let them in': 'وافق ودخّله', 'Choose a role first': 'اختار الصلاحية الأول', 'Pick at least one project for this role': 'اختار مشروع واحد على الأقل للصلاحية دي', 'Request cleared': 'تم مسح الطلب', 'Clear this request? They will be able to ask again.': 'تمسح الطلب؟ هيقدر يطلب مرة تانية.', 'This request was already answered': 'تم الرد على الطلب ده قبل كده',
    'access requested': 'طلب الدخول', 'access declined': 'رفض طلب دخول', 'role added': 'أضاف صلاحية', 'role changed': 'عدّل صلاحية', 'role deleted': 'حذف صلاحية',
    'Roles': 'الصلاحيات', '+ New role': '+ صلاحية جديدة', 'My roles': 'صلاحياتي', 'Built-in roles': 'الصلاحيات الأساسية', 'No custom roles yet. Make one for a team that needs different alerts or rights.': 'لا توجد صلاحيات خاصة. اعمل واحدة لفريق محتاج تنبيهات أو حقوق مختلفة.', 'Built-in roles can’t be changed. Start a new role from one of them instead.': 'الصلاحيات الأساسية لا تتغير. ابدأ صلاحية جديدة من واحدة منها.', 'Full access': 'كل الصلاحيات',
    'New role': 'صلاحية جديدة', 'Edit role': 'تعديل الصلاحية', 'Role name': 'اسم الصلاحية', 'For example: Workshop': 'مثال: الورشة', 'Start from': 'ابدأ من', 'Notes on trucks': 'الملاحظات على الجرارات', 'No notes': 'بدون ملاحظات', 'Own projects': 'مشاريعه', 'Can do and gets': 'يقدر يعمل ويوصله',
    'Add and close follow-ups': 'إضافة وقفل المتابعات', 'A follow-up alerts everyone about that truck': 'المتابعة بتنبّه الكل عن الجرار', 'Watch trucks': 'مراقبة جرارات', 'Chooses trucks and gets their changes': 'يختار جرارات ويوصله تغييراتها', 'Follow projects': 'متابعة مشاريع', 'Chooses projects and gets their changes': 'يختار مشاريع ويوصله تغييراتها', 'Told when a truck is stuck too long': 'يوصله تنبيه لو جرار اتأخر زيادة', 'Alerts for assigned projects': 'تنبيهات المشاريع المسندة', 'Every change in the projects you give the person': 'كل تغيير في المشاريع اللي تحددها للشخص', 'Idle and garage alerts': 'تنبيهات التوقف والجراج', 'Trucks going idle, or at the garage with an open RFR': 'الجرارات اللي بتقف، أو في الجراج وعليها طلب إصلاح', 'Everyone can see the fleet, truck pages and live GPS. Admin stays with the Owner.': 'الكل يقدر يشوف الأسطول وصفحات الجرارات والموقع المباشر. الإدارة للمالك فقط.',
    'Create role': 'إنشاء الصلاحية', 'Delete role': 'حذف الصلاحية', 'Delete this role?': 'تحذف الصلاحية دي؟', 'Role deleted': 'تم حذف الصلاحية', 'Give the role a name': 'اكتب اسم الصلاحية', 'Role created. Give it to people in Users.': 'تم إنشاء الصلاحية. حددها للأشخاص من المستخدمين.', 'Notes on all trucks': 'ملاحظات على كل الجرارات', 'Can only look': 'مشاهدة فقط', 'There is already a role with this name': 'في صلاحية بنفس الاسم', 'Built-in roles can’t be changed. Pick another name.': 'الصلاحيات الأساسية لا تتغير. اختار اسم تاني.', 'Give the role a name (letters and numbers)': 'اكتب اسم الصلاحية (حروف وأرقام)', 'Your role cannot add follow-ups': 'صلاحيتك لا تسمح بإضافة متابعات',
    'You get: trucks with a follow-up': 'بيوصلك: الجرارات اللي عليها متابعة', 'follow-ups assigned to you': 'المتابعات المسندة لك', 'your projects': 'مشاريعك', 'idle trucks and trucks at the garage': 'الجرارات المتوقفة واللي في الجراج', 'trucks you watch': 'الجرارات اللي بتراقبها', 'projects you follow': 'المشاريع اللي بتتابعها',
    'In garage': 'في الجراج', 'With an open RFR': 'عليها طلب إصلاح', 'Idle over 3 days': 'متوقف أكثر من 3 أيام', 'On 24H rest': 'في راحة 24 ساعة', 'Average garage stay': 'متوسط مدة الجراج', 'units': 'مركبة', 'All units': 'كل المركبات', 'change since the end of yesterday': 'التغيير من نهاية أمس', 'no change': 'بدون تغيير',
    'Last 14 days': 'آخر 14 يوم', 'Show as a table': 'عرض كجدول', 'Day': 'اليوم', 'Now': 'الآن', 'Today so far': 'اليوم حتى الآن', 'All of yesterday': 'أمس بالكامل', 'Started a trip': 'بدأت رحلة', 'The 14-day history covers the whole fleet. Choose “All projects” to see it.': 'سجل الـ14 يوم للأسطول كله. اختار "كل المشاريع" علشان تشوفه.',
    'RFR on the road': 'إصلاح بالطريق', 'How many days': 'عدد الأيام', 'Under 1': 'أقل من 1', 'Longest': 'الأطول', 'Where they are': 'أماكنها', 'Not set': 'غير محدد', 'Nothing here right now': 'لا يوجد شيء الآن', 'Biggest': 'الأكبر', 'Most not working': 'الأكثر توقفًا', 'Lowest utilisation': 'الأقل تشغيلًا',
    'Today': 'اليوم', 'Yesterday': 'أمس', 'yesterday': 'أمس', 'just now': 'الآن',
    'Back': 'رجوع', 'Share': 'مشاركة', 'Refresh': 'تحديث', 'Watch this truck': 'راقب الجرار', 'Open live map': 'افتح الخريطة', 'Center on truck': 'ركّز على الجرار',
  };
  const U = { minute: ['دقيقة', 'دقيقتين', 'دقائق'], min: ['دقيقة', 'دقيقتين', 'دقائق'], hour: ['ساعة', 'ساعتين', 'ساعات'], h: ['ساعة', 'ساعتين', 'ساعات'], day: ['يوم', 'يومين', 'أيام'],
    week: ['أسبوع', 'أسبوعين', 'أسابيع'], month: ['شهر', 'شهرين', 'أشهر'], year: ['سنة', 'سنتين', 'سنوات'], note: ['ملاحظة', 'ملاحظتين', 'ملاحظات'] };
  const count = (n, u) => { const f = U[u.toLowerCase()], x = Number(n); return x === 1 ? f[0] : x === 2 ? f[1] : n + ' ' + (x >= 3 && x <= 10 && x % 1 === 0 ? f[2] : f[0]); };
  const DUR = '([\\d.]+) (minute|min|hour|h|day|week|month|year|note)s?';
  const M = { Jan: 'يناير', Feb: 'فبراير', Mar: 'مارس', Apr: 'أبريل', May: 'مايو', Jun: 'يونيو', Jul: 'يوليو', Aug: 'أغسطس', Sep: 'سبتمبر', Sept: 'سبتمبر', Oct: 'أكتوبر', Nov: 'نوفمبر', Dec: 'ديسمبر' };
  const W = { Sun: 'الأحد', Mon: 'الاثنين', Tue: 'الثلاثاء', Wed: 'الأربعاء', Thu: 'الخميس', Fri: 'الجمعة', Sat: 'السبت' };
  // [pattern, replacement(match)] — tried in order on the whole text
  const P = [
    [/^(.+?) \| (.+)$/, m => tr(m[1]) + ' | ' + tr(m[2])],
    [/^Project changed: (.+)$/, m => 'تغيير المشروع: ' + tr(m[1])], [/^Unpaired from (.+)$/, m => 'اتفصل عن ' + m[1]], [/^Paired with (.+)$/, m => 'اقترن مع ' + m[1]], [/^(WO-\S+) closed$/, m => 'اتقفل ' + m[1]],
    [/^Share (\S+)$/, m => 'مشاركة ' + m[1]], [/^(Truck|Trailer) (\S*\d\S*)$/, m => D[m[1]] + ' ' + m[2]], [/^RFR record$/, () => 'سجل RFR'], [/^(\d+) RFRs?$/, m => m[1] + ' RFR'], [/^Recorded since (.+)$/, m => 'مسجّل من ' + m[1]],
    [/^(.+?)(\s*→\s*)(.+)$/, m => tr(m[1]) + ' ← ' + tr(m[3])],
    [new RegExp('^' + DUR + '$', 'i'), m => count(m[1], m[2])],
    [new RegExp('^' + DUR + ' ago$', 'i'), m => 'من ' + count(m[1], m[2])],
    [new RegExp('^for ' + DUR + '$', 'i'), m => 'منذ ' + count(m[1], m[2])],
    [new RegExp('^after ' + DUR + '$', 'i'), m => 'بعد ' + count(m[1], m[2])],
    [new RegExp('^idle for ' + DUR + '$', 'i'), m => 'متوقف منذ ' + count(m[1], m[2])],
    [new RegExp('^(\\S+) idle for ' + DUR + '$', 'i'), m => m[1] + ' متوقف منذ ' + count(m[2], m[3])],
    [new RegExp('^(\\S+) in garage ' + DUR + '$', 'i'), m => m[1] + ' في الجراج منذ ' + count(m[2], m[3])],
    [new RegExp('^(\\S+) RFR open for ' + DUR + ', not in garage$', 'i'), m => m[1] + ' طلب إصلاح مفتوح منذ ' + count(m[2], m[3]) + ' وليس في الجراج'],
    [/^(\d+) days in garage$/, m => count(m[1], 'day') + ' في الجراج'],
    [/^for (.+)$/, m => 'لـ ' + m[1]],
    [/^(.+) \((Truck|Trailer)\)$/, m => m[1] + ' (' + D[m[2]] + ')'],
    [/^(On Trip|Idle – No WO|In Garage – Maintenance|Service) \((.+)\)$/, m => D[m[1]] + ' (' + m[2] + ')'],
    [/^(\d+) (trucks|trailers)$/, m => m[1] + ' ' + D[m[2]]],
    [/^(\d+) of (\d+) working$/, m => m[1] + ' من ' + m[2] + ' شغالة'], [/^(\d+) not in garage$/, m => m[1] + ' خارج الجراج'], [/^of (\d+) idle$/, m => 'من ' + m[1] + ' متوقف'],
    [/^(\d+) (in garage|idle|RFR open|service)$/, m => m[1] + ' ' + { 'in garage': 'في الجراج', idle: 'متوقف', 'RFR open': 'طلب إصلاح', service: 'خدمة' }[m[2]]], [/^(\d+) (person|people)$/, m => m[1] + ' شخص'], [/^See all (\d+)$/, m => 'عرض الكل ' + m[1]],
    [/^Asked (.+)$/, m => 'طلب ' + tr(m[1])], [/^Decline (.+)\?$/, m => 'ترفض ' + m[1] + '؟'], [/^(.+) can use ROMS Fleet now$/, m => m[1] + ' يقدر يستخدم ROMS Fleet الآن'], [/^Move the (\d+) .+ another role first$/, m => 'انقل ' + m[1] + ' شخص بالصلاحية دي لصلاحية تانية الأول'],
    [/^(\d+) of (\d+)$/, m => m[1] + ' من ' + m[2]],
    [/^(\d+) (open|now|signed in|changes|for you|active)$/, m => m[1] + ' ' + { open: 'مفتوح', now: 'الآن', 'signed in': 'جهاز مسجّل', changes: 'تغيير', 'for you': 'لك', active: 'نشط' }[m[2]]],
    [/^(\d+) signed-in phones?$/, m => m[1] + ' موبايل مسجّل'],
    [/^Show (\d+) more$/, m => 'عرض ' + m[1] + ' أخرى'],
    [/^paired with (.+)$/, m => 'مقترن مع ' + m[1]],
    [new RegExp('^Old location, ' + DUR + ' ago$', 'i'), m => 'موقع قديم من ' + count(m[1], m[2])], [new RegExp('^No GPS signal for ' + DUR + '$', 'i'), m => 'لا توجد إشارة GPS منذ ' + count(m[1], m[2])], [/^may have moved since$/, () => 'ممكن يكون اتحرك'],
    [/^Last signal (.+)$/, m => 'آخر إشارة ' + tr(m[1])],
    [/^via (.+)$/, m => 'عن طريق ' + m[1]],
    [/^live feed paused since (.+)$/, m => 'البث متوقف منذ ' + tr(m[1])],
    [/^GPS service: (.+)$/, m => 'خدمة GPS: ' + m[1]],
    [/^Finding (.+)…$/, m => 'جاري البحث عن ' + m[1] + '…'],
    [/^Add a note about (.+)…$/, m => 'اكتب ملاحظة عن ' + m[1] + '…'],
    [/^Version (\d+)$/, m => 'النسخة ' + m[1]], [/^Truck (.+)$/, m => 'جرار ' + m[1]],
    [/^RFR (\d+)$/, m => 'طلب إصلاح ' + m[1]],
    [/^Notified (.+)$/, m => 'تاريخ الإبلاغ ' + tr(m[1])],
    [/^Due (.+)$/, m => 'مستحق ' + tr(m[1])], [/^was due (.+)$/, m => 'كان مستحق ' + tr(m[1])], [/^Overdue$/, () => 'متأخر'], [/^due (.+)$/, m => 'مستحق ' + tr(m[1])],
    [/^done by (.+?) (\d{1,2}\/.+)$/, m => 'تم بواسطة ' + m[1] + ' ' + tr(m[2])],
    [/^Assigned to you: (.+)$/, m => 'مسندة لك: ' + m[1]], [/^Follow-up on (.+)$/, m => 'متابعة على ' + m[1]], [/^Follow-up closed: (.+)$/, m => 'اتقفلت متابعة: ' + m[1]], [/^Overdue follow-up: (.+)$/, m => 'متابعة متأخرة: ' + m[1]],
    [/^(\d+) updates$/, m => m[1] + ' تحديثات'], [/^\+(\d+) more$/, m => '+' + m[1] + ' أخرى'],
    [/^sync (.+)$/, m => 'مزامنة ' + tr(m[1])], [/^Updated$/, () => 'تم التحديث'], [/^last sync (.+)$/, m => 'آخر مزامنة ' + tr(m[1])], [/^Data: (.+)$/, m => 'البيانات: ' + m[1]],
    [/^Watching (.+)$/, m => 'بتراقب ' + m[1]], [/^Stopped watching (.+)$/, m => 'وقفت مراقبة ' + m[1]], [/^Following (.+)$/, m => 'بتتابع ' + m[1]], [/^Stopped following (.+)$/, m => 'وقفت متابعة ' + m[1]], [/^No unit called (.+)$/, m => 'لا توجد مركبة باسم ' + m[1]],
    [/^Seen (.+)$/, m => 'ظهر ' + tr(m[1])], [/^seen (.+)$/, m => 'ظهر ' + tr(m[1])], [/^Not on (v\d+) yet$/, m => 'لسه مش على ' + m[1]],
    [/^Sent to (\d+) (person|people)$/, m => 'اتبعتت إلى ' + m[1] + ' شخص'], [/^(\d+) with notifications$/, m => m[1] + ' إشعاراتهم مفعّلة'], [/^Signed out of (\d+) phones?$/, m => 'تم تسجيل الخروج من ' + m[1] + ' موبايل'],
    [/^Send this message to (.+)\?$/, m => 'تبعت الرسالة إلى ' + (m[1] === 'everyone' ? 'الكل' : tr(m[1])) + '؟'], [/^Sign (.+) out of every phone\? .+$/, m => 'تسجّل خروج ' + m[1] + ' من كل الموبايلات؟'], [/^Remove (.+)\? .+$/, m => 'تحذف ' + m[1] + '؟ هيخرج من التطبيق ومش هيقدر يدخل.'],
    [/^Message from (.+)$/, m => 'رسالة من ' + m[1]], [/^Could not turn on notifications: (.+)$/, m => 'تعذر تفعيل الإشعارات: ' + m[1]],
    [/^(.+) is not added to ROMS Fleet yet\. Ask the developer to add you\.$/, m => m[1] + ' غير مضاف إلى ROMS Fleet. اطلب من المطور إضافتك.'],
    [/^Data as of (.+)$/, m => 'بيانات ' + tr(m[1])],
    [/^(Good morning|Good afternoon|Good evening|Working late), (.+)$/, m => D[m[1]] + '، ' + m[2]],
    [/^([\d.]+)% of fleet$/, m => m[1] + '% من الأسطول'],
    [/^(\d+) km\/h$/, m => m[1] + ' كم/س'],
    [/^(.+), (Follow-up|Watched|Followed project|Your project|Operation)$/, m => tr(m[1]) + '، ' + D[m[2]]],
    [/^(.+), (Garage|RFR|Idle|Trip|Service)$/, m => tr(m[1]) + '، ' + D[m[2]]],
  ];
  const DAYS = { Monday: 'الاثنين', Tuesday: 'الثلاثاء', Wednesday: 'الأربعاء', Thursday: 'الخميس', Friday: 'الجمعة', Saturday: 'السبت', Sunday: 'الأحد' };
  function dates(s) {
    return s.replace(/\b(January|February|March|April|June|July|August|September|October|November|December)\b/g, a => a.slice(0, 3)).replace(/\b(\d{1,2})([\/ ])(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)\b(\/(?=\d))?/g, (a, d, sep, mo, y) => d + ' ' + M[mo] + (y ? ' ' : ''))
      .replace(/\b(\d{1,2}:\d{2})\s?([AP])M\b/g, (a, t, x) => t + ' ' + (x === 'A' ? 'ص' : 'م'))
      .replace(/\b(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\b,?/g, a => DAYS[a.replace(',', '')])
      .replace(/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat),?(?= \d)/, (a, w) => W[w]);
  }
  function tr(s) {
    s = String(s == null ? '' : s);
    if (!/[A-Za-z]/.test(s)) return s;
    const lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0], k = s.trim().replace(/\s+/g, ' ');
    if (Object.prototype.hasOwnProperty.call(D, k)) return lead + D[k] + tail;
    if (/\n/.test(s.trim())) return s.split('\n').map(tr).join('\n');
    if (/(^|\s)·(\s|$)/.test(k)) return lead + k.split(/(?:^|\s)·(?:\s|$)/).map(x => tr(x)).join(' · ').trim().replace(/^·/, '· ').replace(/·$/, ' ·').replace(/ {2,}/g, ' ') + tail;
    for (let i = 0; i < P.length; i++) { const m = k.match(P[i][0]); if (m) return lead + P[i][1](m) + tail; }
    const d = dates(k);
    return d === k ? s : lead + d + tail;
  }
  const api = { tr: tr, ar: false };
  G.ROMS_I18N = api;
  if (typeof document === 'undefined') return;   // service worker only needs tr()

  try { api.ar = JSON.parse(localStorage.getItem('roms.lang') || '"en"') === 'ar'; } catch (e) { /* blocked */ }
  if (!api.ar) return;

  document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl';
  // What people typed themselves is never translated
  const SKIP = '.note-text, .aud-det, .no-tr, .leaflet-container, .ev.bc, #pvBody, .bc-pv, script, style, textarea';
  const node = t => {
    const p = t.parentElement; if (!p || !/[A-Za-z]/.test(t.nodeValue) || p.closest(SKIP)) return;
    const v = tr(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v;
  };
  const attrs = el => ['placeholder', 'aria-label'].forEach(a => { const v = el.getAttribute(a); if (v) { const n = tr(v); if (n !== v) el.setAttribute(a, n); } });
  const walk = root => {
    if (root.nodeType === 3) return node(root);
    if (root.nodeType !== 1) return;
    attrs(root); root.querySelectorAll('[placeholder],[aria-label]').forEach(attrs);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode())) node(t);
  };
  walk(document.body);
  new MutationObserver(ms => ms.forEach(m => { if (m.type === 'characterData') node(m.target); else m.addedNodes.forEach(walk); }))
    .observe(document.body, { childList: true, subtree: true, characterData: true });
  const c = window.confirm.bind(window), p = window.prompt.bind(window);
  window.confirm = m => c(tr(m)); window.prompt = (m, d) => p(tr(m), d);
})(typeof self !== 'undefined' ? self : this);
