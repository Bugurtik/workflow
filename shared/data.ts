import type {
  RequestStatus,
  RequestPriority,
  UserDTO,
  CustomerDTO,
  CategoryDTO,
  RequestDTO,
  RequestCommentDTO,
  RequestEventDTO
} from './types'

export const users: UserDTO[] = [
  { id: 'u-bb', name: 'Брунгильда Брунгильдовна', initials: 'ББ', role: 'operator', email: 'operator@workflow.ru', active: true },
  { id: 'u-oleg', name: 'Олег Соколов', initials: 'ОС', role: 'executor', email: 'executor@soklov.ru', active: true },
  { id: 'u-ivan', name: 'Иван Петров', initials: 'ИП', role: 'executor', email: 'executor@petrov.ru', active: true },
  { id: 'u-ms', name: 'Мария Смирнова', initials: 'МС', role: 'client', email: 'm.smirnova@vektor.ru', active: true },
  { id: 'u-iv', name: 'Игорь Ветров', initials: 'ИВ', role: 'client', email: 'i.vetrov@sfcar.ru', active: true },
  { id: 'u-dl', name: 'Дарья Лобова', initials: 'ДЛ', role: 'client', email: 'd.lobova@atlas.ru', active: true },
  { id: 'u-pg', name: 'Павел Гусев', initials: 'ПГ', role: 'client', email: 'p.gusev@pulse.ru', active: true },
  { id: 'u-avl', name: 'Анна Власова', initials: 'АВ', role: 'client', email: 'a.vlasova@granit.ru', active: true },
  { id: 'u-es', name: 'Егор Сычёв', initials: 'ЕС', role: 'client', email: 'e.sychev@sfcar.ru', active: true },
  { id: 'u-rt', name: 'Роман Титов', initials: 'РТ', role: 'client', email: 'r.titov@pulse.ru', active: true }
]

export const customers: CustomerDTO[] = [
  { id: 'c-vektor', name: 'АО «Вектор»' },
  { id: 'c-sfera', name: 'ООО «Сфера»' },
  { id: 'c-atlas', name: 'ООО «Атлас»' },
  { id: 'c-pulse', name: 'ООО «Пульс»' },
  { id: 'c-granit', name: 'ООО «Гранит»' }
]

export const categories: CategoryDTO[] = [
  { id: 'cat-access', name: 'Доступ и учётные записи', description: 'Вход, роли и права сотрудников' },
  { id: 'cat-software', name: 'Программное обеспечение', description: 'Ошибки и обновления приложений' },
  { id: 'cat-hardware', name: 'Оборудование', description: 'Компьютеры, принтеры и периферия' },
  { id: 'cat-infra', name: 'Инфраструктура', description: 'Серверы, сети и хранение данных' },
  { id: 'cat-security', name: 'Безопасность', description: 'Сертификаты, доступы и защита' },
  { id: 'cat-integration', name: 'Интеграции', description: 'Обмен данными между системами' },
  { id: 'cat-reference', name: 'Справочные данные', description: 'Контакты и реквизиты компаний' }
]

function comments(items: Array<{ id: string; authorId: string; createdAt: string; text: string }>): RequestCommentDTO[] {
  return items.map((c, i) => ({
    id: c.id,
    authorId: c.authorId,
    createdAt: c.createdAt,
    text: c.text,
    sequence: i
  }))
}

function timeline(items: Array<{ id: string; createdAt: string; text: string }>): RequestEventDTO[] {
  return items.map((t) => ({ id: t.id, createdAt: t.createdAt, text: t.text }))
}

const t05 = '2026-10-05T09:14:00+07:00'
const t05b = '2026-10-05T09:25:00+07:00'
const t05c = '2026-10-05T10:00:00+07:00'
const t05d = '2026-10-05T10:05:00+07:00'
const t04 = '2026-10-04T16:20:00+07:00'
const t04b = '2026-10-04T17:02:00+07:00'
const t03 = '2026-10-03T10:15:00+07:00'

export const requests: RequestDTO[] = [
  {
    id: 'req-1042',
    number: '#1042',
    title: 'Не работает доступ к CRM',
    customerId: 'c-vektor',
    creatorId: 'u-ms',
    executorId: 'u-bb',
    status: 'in-progress' as RequestStatus,
    priority: 'high' as RequestPriority,
    createdAt: t05,
    categoryId: 'cat-access',
    slaDue: '2026-10-05T13:14:00+07:00',
    description: 'Не можем войти с рабочих компьютеров в CRM. После обновления сбросилась группа доступа — нужна помощь.',
    comments: comments([
      { id: 'c1', authorId: 'u-ms', createdAt: t05, text: 'Не можем войти с рабочих компьютеров. Нужна помощь.' },
      { id: 'c2', authorId: 'u-bb', createdAt: t05b, text: 'Заявку приняла. Проверяем права доступа.' },
      { id: 'c3', authorId: 'u-bb', createdAt: t05d, text: 'Нашла причину: после обновления сбросилась группа доступа.' }
    ]),
    timeline: timeline([
      { id: 't1', createdAt: t05, text: 'Мария создала заявку' },
      { id: 't2', createdAt: t05b, text: 'Оператор назначил Брунгильду Брунгильдовну' },
      { id: 't3', createdAt: t05c, text: 'Брунгильда начала работу' }
    ])
  },
  {
    id: 'req-1041',
    number: '#1041',
    title: 'Ошибка выгрузки отчёта',
    customerId: 'c-sfera',
    creatorId: 'u-iv',
    executorId: 'u-oleg',
    status: 'escalated' as RequestStatus,
    priority: 'critical' as RequestPriority,
    createdAt: '2026-10-05T08:40:00+07:00',
    categoryId: 'cat-software',
    slaDue: '2026-10-05T11:40:00+07:00',
    description: 'При выгрузке отчёта за месяц возникает ошибка «Недостаточно прав».',
    comments: comments([
      { id: 'c1', authorId: 'u-iv', createdAt: '2026-10-05T08:40:00+07:00', text: 'Отчёт не выгружается, нужна помощь старшего специалиста.' }
    ]),
    timeline: timeline([
      { id: 't1', createdAt: '2026-10-05T08:40:00+07:00', text: 'Игорь создал заявку' },
      { id: 't2', createdAt: '2026-10-05T09:00:00+07:00', text: 'Заявка эскалирована — требуется помощь специалиста' }
    ])
  },
  {
    id: 'req-1040',
    number: '#1040',
    title: 'Подключить нового сотрудника',
    customerId: 'c-atlas',
    creatorId: 'u-dl',
    executorId: 'u-ivan',
    status: 'assigned' as RequestStatus,
    priority: 'normal' as RequestPriority,
    createdAt: t04,
    categoryId: 'cat-access',
    slaDue: '2026-10-06T16:20:00+07:00',
    description: 'Требуется создать учётную запись и выдать доступы новому сотруднику отдела продаж.',
    comments: comments([
      { id: 'c1', authorId: 'u-dl', createdAt: t04, text: 'Новый сотрудник выходит в понедельник, доступы нужны заранее.' }
    ]),
    timeline: timeline([
      { id: 't1', createdAt: t04, text: 'Дарья создала заявку' },
      { id: 't2', createdAt: t04b, text: 'Оператор назначил Ивана Петрова' }
    ])
  },
  {
    id: 'req-1039',
    number: '#1039',
    title: 'Обновить сертификат',
    customerId: 'c-pulse',
    creatorId: 'u-pg',
    executorId: null,
    status: 'new' as RequestStatus,
    priority: 'high' as RequestPriority,
    createdAt: '2026-10-04T14:05:00+07:00',
    categoryId: 'cat-security',
    slaDue: '2026-10-04T18:05:00+07:00',
    description: 'Истекает срок действия SSL-сертификата на основном домене.',
    comments: [],
    timeline: timeline([
      { id: 't1', createdAt: '2026-10-04T14:05:00+07:00', text: 'Павел Гусев создал заявку' }
    ])
  },
  {
    id: 'req-1038',
    number: '#1038',
    title: 'Настроить резервное копирование',
    customerId: 'c-granit',
    creatorId: 'u-avl',
    executorId: 'u-bb',
    status: 'waiting' as RequestStatus,
    priority: 'normal' as RequestPriority,
    createdAt: '2026-10-04T11:32:00+07:00',
    categoryId: 'cat-infra',
    slaDue: '2026-10-04T15:32:00+07:00',
    description: 'Нужно настроить ежедневное резервное копирование базы данных на внешний хост.',
    comments: comments([
      { id: 'c1', authorId: 'u-avl', createdAt: '2026-10-04T11:32:00+07:00', text: 'Жду информацию о доступном месте на сервере.' }
    ]),
    timeline: timeline([
      { id: 't1', createdAt: '2026-10-04T11:32:00+07:00', text: 'Анна создала заявку' },
      { id: 't2', createdAt: '2026-10-04T13:00:00+07:00', text: 'Работа приостановлена — ожидаем ответ клиента' }
    ])
  },
  {
    id: 'req-1037',
    number: '#1037',
    title: 'Сбой печати документов',
    customerId: 'c-sfera',
    creatorId: 'u-es',
    executorId: 'u-oleg',
    status: 'resolved' as RequestStatus,
    priority: 'normal' as RequestPriority,
    createdAt: t03,
    categoryId: 'cat-hardware',
    slaDue: '2026-10-03T14:15:00+07:00',
    description: 'Принтер не печатает документы из общего доступа.',
    comments: comments([
      { id: 'c1', authorId: 'u-es', createdAt: t03, text: 'Проблема возникала у нескольких сотрудников.' },
      { id: 'c2', authorId: 'u-oleg', createdAt: '2026-10-03T12:40:00+07:00', text: 'Перезапустил службу печати, всё работает.' }
    ]),
    timeline: timeline([
      { id: 't1', createdAt: t03, text: 'Егор создал заявку' },
      { id: 't2', createdAt: '2026-10-03T10:50:00+07:00', text: 'Оператор назначил Олега Соколова' },
      { id: 't3', createdAt: '2026-10-03T12:40:00+07:00', text: 'Олег зафиксировал решение' }
    ])
  },
  {
    id: 'req-1036',
    number: '#1036',
    title: 'Изменить права доступа',
    customerId: 'c-vektor',
    creatorId: 'u-ms',
    executorId: 'u-ivan',
    status: 'closed' as RequestStatus,
    priority: 'low' as RequestPriority,
    createdAt: '2026-10-03T09:00:00+07:00',
    categoryId: 'cat-access',
    slaDue: '2026-10-04T09:00:00+07:00',
    description: 'Сотруднице отдела кадров нужны права на редактирование справочника.',
    comments: comments([
      { id: 'c1', authorId: 'u-ms', createdAt: '2026-10-03T09:00:00+07:00', text: 'Права нужны к концу дня.' },
      { id: 'c2', authorId: 'u-ivan', createdAt: '2026-10-03T09:45:00+07:00', text: 'Подготовил доступ, прошу проверить.' },
      { id: 'c3', authorId: 'u-ms', createdAt: '2026-10-03T10:05:00+07:00', text: 'Всё работает, спасибо.' }
    ]),
    timeline: timeline([
      { id: 't1', createdAt: '2026-10-03T09:00:00+07:00', text: 'Мария создала заявку' },
      { id: 't2', createdAt: '2026-10-03T09:15:00+07:00', text: 'Оператор назначил Ивана Петрова' },
      { id: 't3', createdAt: '2026-10-03T09:45:00+07:00', text: 'Иван зафиксировал решение' },
      { id: 't4', createdAt: '2026-10-03T10:05:00+07:00', text: 'Заявка закрыта после подтверждения' }
    ])
  },
  {
    id: 'req-1035',
    number: '#1035',
    title: 'Ошибка авторизации в кабинете',
    customerId: 'c-pulse',
    creatorId: 'u-rt',
    executorId: null,
    status: 'new' as RequestStatus,
    priority: 'normal' as RequestPriority,
    createdAt: '2026-10-02T17:45:00+07:00',
    categoryId: 'cat-software',
    slaDue: '2026-10-03T17:45:00+07:00',
    description: 'Сотрудник не может войти в личный кабинет, пишет о неверном пароле.',
    comments: [],
    timeline: timeline([
      { id: 't1', createdAt: '2026-10-02T17:45:00+07:00', text: 'Роман Титов создал заявку' }
    ])
  },
  {
    id: 'req-1034',
    number: '#1034',
    title: 'Подключить почтовый ящик',
    customerId: 'c-granit',
    creatorId: 'u-avl',
    executorId: 'u-bb',
    status: 'closed' as RequestStatus,
    priority: 'high' as RequestPriority,
    createdAt: '2026-10-02T09:14:00+07:00',
    categoryId: 'cat-integration',
    slaDue: '2026-10-02T13:14:00+07:00',
    description: 'Общая почта отдела не подключается к корпоративному ящику поддержки.',
    comments: comments([
      { id: 'c1', authorId: 'u-avl', createdAt: '2026-10-02T09:14:00+07:00', text: 'Почта не синхронизируется с момента обновления.' }
    ]),
    timeline: timeline([
      { id: 't1', createdAt: '2026-10-02T09:14:00+07:00', text: 'Анна создала заявку' },
      { id: 't2', createdAt: '2026-10-02T10:20:00+07:00', text: 'Оператор назначил Брунгильду Брунгильдовну' },
      { id: 't3', createdAt: '2026-10-02T11:50:00+07:00', text: 'Заявка закрыта' }
    ])
  },
  {
    id: 'req-1033',
    number: '#1033',
    title: 'Недоступен файловый сервер',
    customerId: 'c-atlas',
    creatorId: 'u-dl',
    executorId: 'u-ivan',
    status: 'in-progress' as RequestStatus,
    priority: 'critical' as RequestPriority,
    createdAt: '2026-10-02T08:30:00+07:00',
    categoryId: 'cat-infra',
    slaDue: '2026-10-02T11:30:00+07:00',
    description: 'Файловый сервер недоступен для отдела разработки, работники не могут открыть проекты.',
    comments: comments([
      { id: 'c1', authorId: 'u-dl', createdAt: '2026-10-02T08:30:00+07:00', text: 'Весь отдел не может работать.' }
    ]),
    timeline: timeline([
      { id: 't1', createdAt: '2026-10-02T08:30:00+07:00', text: 'Дарья создала заявку' },
      { id: 't2', createdAt: '2026-10-02T08:55:00+07:00', text: 'Иван начал работу' }
    ])
  },
  {
    id: 'req-1032',
    number: '#1032',
    title: 'Изменить контакты компании',
    customerId: 'c-sfera',
    creatorId: 'u-es',
    executorId: 'u-oleg',
    status: 'resolved' as RequestStatus,
    priority: 'low' as RequestPriority,
    createdAt: '2026-10-01T15:10:00+07:00',
    categoryId: 'cat-reference',
    slaDue: '2026-10-02T15:10:00+07:00',
    description: 'Нужно обновить контактные данные и юридический адрес в профиле компании.',
    comments: comments([
      { id: 'c1', authorId: 'u-es', createdAt: '2026-10-01T15:10:00+07:00', text: 'Данные указаны в прикреплённых документах.' }
    ]),
    timeline: timeline([
      { id: 't1', createdAt: '2026-10-01T15:10:00+07:00', text: 'Егор создал заявку' },
      { id: 't2', createdAt: '2026-10-01T16:00:00+07:00', text: 'Олег зафиксировал решение' }
    ])
  },
  {
    id: 'req-1031',
    number: '#1031',
    title: 'Проверить интеграцию',
    customerId: 'c-vektor',
    creatorId: 'u-ms',
    executorId: 'u-bb',
    status: 'waiting' as RequestStatus,
    priority: 'normal' as RequestPriority,
    createdAt: '2026-10-01T12:00:00+07:00',
    categoryId: 'cat-integration',
    slaDue: '2026-10-02T12:00:00+07:00',
    description: 'Не проходит синхронизация между CRM и бухгалтерской системой, нужна проверка логов.',
    comments: comments([
      { id: 'c1', authorId: 'u-ms', createdAt: '2026-10-01T12:00:00+07:00', text: 'Последняя синхронизация завершилась ошибкой.' }
    ]),
    timeline: timeline([
      { id: 't1', createdAt: '2026-10-01T12:00:00+07:00', text: 'Мария создала заявку' },
      { id: 't2', createdAt: '2026-10-01T13:30:00+07:00', text: 'Оператор назначил Брунгильду Брунгильдовну' }
    ])
  }
]