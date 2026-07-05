// Справочники и стартовые (демо) данные системы Service Desk.

export const CATEGORIES = [
  { value: 'hardware', label: 'Железо' },
  { value: 'software', label: 'ПО' },
  { value: 'network', label: 'Сеть' },
  { value: 'access', label: 'Доступ/Учётные записи' },
]

export const PRIORITIES = [
  { value: 'low', label: 'Низкий', color: 'bg-slate-100 text-slate-600 ring-slate-300' },
  { value: 'medium', label: 'Средний', color: 'bg-blue-50 text-blue-700 ring-blue-300' },
  { value: 'high', label: 'Высокий', color: 'bg-orange-50 text-orange-700 ring-orange-300' },
  { value: 'critical', label: 'Критический', color: 'bg-red-50 text-red-700 ring-red-300' },
]

export const STATUSES = [
  { value: 'new', label: 'Новая', color: 'bg-sky-50 text-sky-700 ring-sky-300', dot: 'bg-sky-500' },
  { value: 'in_progress', label: 'В работе', color: 'bg-amber-50 text-amber-700 ring-amber-300', dot: 'bg-amber-500' },
  { value: 'waiting', label: 'Ожидает уточнения', color: 'bg-purple-50 text-purple-700 ring-purple-300', dot: 'bg-purple-500' },
  { value: 'resolved', label: 'Решена', color: 'bg-emerald-50 text-emerald-700 ring-emerald-300', dot: 'bg-emerald-500' },
  { value: 'closed', label: 'Закрыта', color: 'bg-slate-200 text-slate-600 ring-slate-400', dot: 'bg-slate-500' },
]

export const CLOSED_STATUSES = ['resolved', 'closed']

export function categoryLabel(value) {
  return CATEGORIES.find((c) => c.value === value)?.label ?? value
}

export function priorityInfo(value) {
  return PRIORITIES.find((p) => p.value === value) ?? PRIORITIES[0]
}

export function statusInfo(value) {
  return STATUSES.find((s) => s.value === value) ?? STATUSES[0]
}

export const USERS = [
  {
    id: 'u-ivanov',
    name: 'Иван Иванов',
    department: 'Бухгалтерия',
    email: 'ivanov@company.local',
    role: 'employee',
  },
  {
    id: 'u-petrova',
    name: 'Елена Петрова',
    department: 'HR',
    email: 'petrova@company.local',
    role: 'employee',
  },
  {
    id: 'u-smirnov',
    name: 'Алексей Смирнов',
    department: 'Продажи',
    email: 'smirnov@company.local',
    role: 'employee',
  },
  {
    id: 'u-admin',
    name: 'Дмитрий Администраторов',
    department: 'IT-отдел',
    email: 'admin@company.local',
    role: 'admin',
  },
]

export function userById(id) {
  return USERS.find((u) => u.id === id)
}

const ADMIN = 'Дмитрий Администраторов'

// Демонстрационные заявки: разнесены по нескольким месяцам (май–июль 2026),
// чтобы сразу можно было проверить помесячную выгрузку отчёта.
export const INITIAL_TICKETS = [
  {
    id: 'TCK-1001',
    subject: 'Не работает принтер',
    description: 'Принтер HP LaserJet в бухгалтерии не печатает, горит жёлтый индикатор.',
    category: 'hardware',
    priority: 'high',
    status: 'closed',
    createdBy: 'u-ivanov',
    createdAt: '2026-05-04T09:15:00',
    updatedAt: '2026-05-05T14:00:00',
    resolvedAt: '2026-05-05T14:00:00',
    comments: [
      { id: 'c1', author: ADMIN, role: 'admin', text: 'Заменил картридж и почистил печатающую головку. Принтер работает.', createdAt: '2026-05-05T14:00:00' },
    ],
  },
  {
    id: 'TCK-1002',
    subject: 'Нет доступа к почте',
    description: 'Не могу войти в Outlook, пишет неверный пароль, хотя пароль точно верный.',
    category: 'access',
    priority: 'critical',
    status: 'resolved',
    createdBy: 'u-petrova',
    createdAt: '2026-05-12T08:40:00',
    updatedAt: '2026-05-12T10:05:00',
    resolvedAt: '2026-05-12T10:05:00',
    comments: [
      { id: 'c1', author: ADMIN, role: 'admin', text: 'Сбросил пароль в домене, выслал новый на резервную почту.', createdAt: '2026-05-12T10:05:00' },
    ],
  },
  {
    id: 'TCK-1003',
    subject: 'Медленный интернет',
    description: 'В отделе продаж очень медленно грузятся сайты и CRM последние два дня.',
    category: 'network',
    priority: 'medium',
    status: 'closed',
    createdBy: 'u-smirnov',
    createdAt: '2026-05-20T11:00:00',
    updatedAt: '2026-05-22T16:30:00',
    resolvedAt: '2026-05-22T16:30:00',
    comments: [
      { id: 'c1', author: ADMIN, role: 'admin', text: 'Проверяю загрузку канала, подключил диагностику коммутатора.', createdAt: '2026-05-20T13:00:00' },
      { id: 'c2', author: ADMIN, role: 'admin', text: 'Обнаружен перегруженный порт коммутатора, заменили патч-корд и перенастроили VLAN.', createdAt: '2026-05-22T16:30:00' },
    ],
  },
  {
    id: 'TCK-1004',
    subject: 'Не устанавливается обновление 1С',
    description: 'При попытке обновить конфигурацию 1С выдаёт ошибку доступа к файлу базы.',
    category: 'software',
    priority: 'medium',
    status: 'closed',
    createdBy: 'u-ivanov',
    createdAt: '2026-06-02T10:20:00',
    updatedAt: '2026-06-03T12:00:00',
    resolvedAt: '2026-06-03T12:00:00',
    comments: [
      { id: 'c1', author: ADMIN, role: 'admin', text: 'Закрыл процесс, блокирующий файл базы, обновление установлено успешно.', createdAt: '2026-06-03T12:00:00' },
    ],
  },
  {
    id: 'TCK-1005',
    subject: 'Нужен доступ к общей папке HR',
    description: 'Прошу выдать доступ на чтение/запись в папку \\\\fileserver\\HR\\Documents.',
    category: 'access',
    priority: 'low',
    status: 'resolved',
    createdBy: 'u-petrova',
    createdAt: '2026-06-10T09:00:00',
    updatedAt: '2026-06-11T09:30:00',
    resolvedAt: '2026-06-11T09:30:00',
    comments: [
      { id: 'c1', author: ADMIN, role: 'admin', text: 'Доступ выдан согласно заявке, права на чтение и запись.', createdAt: '2026-06-11T09:30:00' },
    ],
  },
  {
    id: 'TCK-1006',
    subject: 'Зависает CRM',
    description: 'CRM-система зависает при формировании отчёта по сделкам за квартал.',
    category: 'software',
    priority: 'high',
    status: 'closed',
    createdBy: 'u-smirnov',
    createdAt: '2026-06-15T13:10:00',
    updatedAt: '2026-06-16T11:15:00',
    resolvedAt: '2026-06-16T11:15:00',
    comments: [
      { id: 'c1', author: ADMIN, role: 'admin', text: 'Увеличили лимит памяти для отчётов и обновили модуль CRM до последней версии.', createdAt: '2026-06-16T11:15:00' },
    ],
  },
  {
    id: 'TCK-1007',
    subject: 'Компьютер не включается',
    description: 'После вчерашнего отключения света компьютер больше не включается, индикаторы не горят.',
    category: 'hardware',
    priority: 'critical',
    status: 'in_progress',
    createdBy: 'u-ivanov',
    createdAt: '2026-06-28T08:05:00',
    updatedAt: '2026-06-28T09:00:00',
    resolvedAt: null,
    comments: [
      { id: 'c1', author: ADMIN, role: 'admin', text: 'Забрал системный блок на диагностику, похоже на выход из строя блока питания.', createdAt: '2026-06-28T09:00:00' },
    ],
  },
  {
    id: 'TCK-1008',
    subject: 'Не приходят письма от кандидатов',
    description: 'Уже второй день не приходят письма на почту HR от кандидатов с hh.ru.',
    category: 'software',
    priority: 'medium',
    status: 'waiting',
    createdBy: 'u-petrova',
    createdAt: '2026-07-01T10:30:00',
    updatedAt: '2026-07-01T15:00:00',
    resolvedAt: null,
    comments: [
      { id: 'c1', author: ADMIN, role: 'admin', text: 'Проверил почтовый фильтр, писем в спаме нет. Уточните, пожалуйста, с какого именно адреса ожидаются письма.', createdAt: '2026-07-01T15:00:00' },
    ],
  },
  {
    id: 'TCK-1009',
    subject: 'Нужен доступ к CRM для нового сотрудника',
    description: 'С понедельника выходит новый менеджер по продажам, нужна учётная запись в CRM.',
    category: 'access',
    priority: 'medium',
    status: 'new',
    createdBy: 'u-smirnov',
    createdAt: '2026-07-03T09:45:00',
    updatedAt: '2026-07-03T09:45:00',
    resolvedAt: null,
    comments: [],
  },
  {
    id: 'TCK-1010',
    subject: 'Не работает сканер',
    description: 'Сетевой сканер в бухгалтерии не сканирует, при сканировании зависает приложение.',
    category: 'hardware',
    priority: 'low',
    status: 'new',
    createdBy: 'u-ivanov',
    createdAt: '2026-07-05T08:30:00',
    updatedAt: '2026-07-05T08:30:00',
    resolvedAt: null,
    comments: [],
  },
  {
    id: 'TCK-1011',
    subject: 'Замена картриджа',
    description: 'Закончился картридж в принтере отдела HR, нужна замена.',
    category: 'hardware',
    priority: 'low',
    status: 'closed',
    createdBy: 'u-petrova',
    createdAt: '2026-07-02T11:00:00',
    updatedAt: '2026-07-04T10:00:00',
    resolvedAt: '2026-07-04T10:00:00',
    comments: [
      { id: 'c1', author: ADMIN, role: 'admin', text: 'Картридж заменён на новый.', createdAt: '2026-07-04T10:00:00' },
    ],
  },
  {
    id: 'TCK-1012',
    subject: 'Не работает VPN из дома',
    description: 'Не удаётся подключиться к корпоративному VPN при удалённой работе, ошибка тайм-аута.',
    category: 'network',
    priority: 'high',
    status: 'in_progress',
    createdBy: 'u-smirnov',
    createdAt: '2026-07-05T07:50:00',
    updatedAt: '2026-07-05T08:10:00',
    resolvedAt: null,
    comments: [
      { id: 'c1', author: ADMIN, role: 'admin', text: 'Проверяю VPN-сервер, похоже на проблему с сертификатом, скоро вернусь с решением.', createdAt: '2026-07-05T08:10:00' },
    ],
  },
]
