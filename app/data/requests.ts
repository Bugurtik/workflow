import type { WorkRequest, RequestStatus, RequestPriority } from '../types'

export const statusMeta: Record<RequestStatus, { label: string }> = {
  new: { label: 'Новая' },
  assigned: { label: 'Назначена' },
  'in-progress': { label: 'В работе' },
  waiting: { label: 'Ожидание' },
  escalated: { label: 'Эскалирована' },
  resolved: { label: 'Решена' },
  closed: { label: 'Закрыта' }
}

export const priorityMeta: Record<RequestPriority, { label: string }> = {
  critical: { label: 'Критический' },
  high: { label: 'Высокий' },
  normal: { label: 'Обычный' },
  low: { label: 'Низкий' }
}

export const mockRequests: WorkRequest[] = [
  {
    id: 'req-1042',
    number: '#1042',
    title: 'Не работает доступ к CRM',
    client: 'АО «Вектор»',
    executor: 'Брунгильда Б.',
    status: 'in-progress',
    priority: 'high',
    createdAt: '5 октября, 09:14',
    category: 'Доступ и учётные записи',
    slaDue: 'Сегодня, 13:14',
    description:
      'Не можем войти с рабочих компьютеров в CRM. После обновления сбросилась группа доступа — нужна помощь.',
    comments: [
      { id: 'c1', author: 'Мария Смирнова', role: 'client', time: '09:14', timeLabel: '5 октября, 09:14', text: 'Не можем войти с рабочих компьютеров. Нужна помощь.' },
      { id: 'c2', author: 'Брунгильда Брунгильдовна', role: 'executor', time: '09:25', timeLabel: '5 октября, 09:25', text: 'Заявку приняла. Проверяем права доступа.' },
      { id: 'c3', author: 'Брунгильда Брунгильдовна', role: 'executor', time: '10:05', timeLabel: '5 октября, 10:05', text: 'Нашла причину: после обновления сбросилась группа доступа.' }
    ],
    timeline: [
      { id: 't1', time: '09:14', timeLabel: '5 октября, 09:14', text: 'Мария создала заявку' },
      { id: 't2', time: '09:25', timeLabel: '5 октября, 09:25', text: 'Оператор назначил Брунгильду Брунгильдовну' },
      { id: 't3', time: '10:00', timeLabel: '5 октября, 10:00', text: 'Брунгильда начала работу' }
    ]
  },
  {
    id: 'req-1041',
    number: '#1041',
    title: 'Ошибка выгрузки отчёта',
    client: 'ООО «Сфера»',
    executor: 'Олег С.',
    status: 'escalated',
    priority: 'critical',
    createdAt: '5 октября, 08:40',
    category: 'Программное обеспечение',
    slaDue: 'Сегодня, 11:40',
    description: 'При выгрузке отчёта за месяц возникает ошибка «Недостаточно прав».',
    comments: [
      { id: 'c1', author: 'Игорь Ветров', role: 'client', time: '08:40', timeLabel: '5 октября, 08:40', text: 'Отчёт не выгружается, нужна помощь старшего специалиста.' }
    ],
    timeline: [
      { id: 't1', time: '08:40', timeLabel: '5 октября, 08:40', text: 'Игорь создал заявку' },
      { id: 't2', time: '09:00', timeLabel: '5 октября, 09:00', text: 'Заявка эскалирована — требуется помощь специалиста' }
    ]
  },
  {
    id: 'req-1040',
    number: '#1040',
    title: 'Подключить нового сотрудника',
    client: 'ООО «Атлас»',
    executor: 'Иван Петров',
    status: 'assigned',
    priority: 'normal',
    createdAt: '4 октября, 16:20',
    category: 'Доступ и учётные записи',
    slaDue: 'Завтра, 16:20',
    description: 'Требуется создать учётную запись и выдать доступы новому сотруднику отдела продаж.',
    comments: [
      { id: 'c1', author: 'Дарья Лобова', role: 'client', time: '16:20', timeLabel: '4 октября, 16:20', text: 'Новый сотрудник выходит в понедельник, доступы нужны заранее.' }
    ],
    timeline: [
      { id: 't1', time: '16:20', timeLabel: '4 октября, 16:20', text: 'Дарья создала заявку' },
      { id: 't2', time: '17:02', timeLabel: '4 октября, 17:02', text: 'Оператор назначил Ивана Петрова' }
    ]
  },
  {
    id: 'req-1039',
    number: '#1039',
    title: 'Обновить сертификат',
    client: 'ООО «Пульс»',
    executor: 'Не назначен',
    status: 'new',
    priority: 'high',
    createdAt: '4 октября, 14:05',
    category: 'Безопасность',
    slaDue: 'Сегодня, 18:05',
    description: 'Истекает срок действия SSL-сертификата на основном домене.',
    comments: [],
    timeline: [
      { id: 't1', time: '14:05', timeLabel: '4 октября, 14:05', text: 'Павел Гусев создал заявку' }
    ]
  },
  {
    id: 'req-1038',
    number: '#1038',
    title: 'Настроить резервное копирование',
    client: 'ООО «Гранит»',
    executor: 'Брунгильда Б.',
    status: 'waiting',
    priority: 'normal',
    createdAt: '4 октября, 11:32',
    category: 'Инфраструктура',
    slaDue: 'Сегодня, 15:32',
    description: 'Нужно настроить ежедневное резервное копирование базы данных на внешний хост.',
    comments: [
      { id: 'c1', author: 'Анна Власова', role: 'client', time: '11:32', timeLabel: '4 октября, 11:32', text: 'Жду информацию о доступном месте на сервере.' }
    ],
    timeline: [
      { id: 't1', time: '11:32', timeLabel: '4 октября, 11:32', text: 'Анна создала заявку' },
      { id: 't2', time: '13:00', timeLabel: '4 октября, 13:00', text: 'Работа приостановлена — ожидаем ответ клиента' }
    ]
  },
  {
    id: 'req-1037',
    number: '#1037',
    title: 'Сбой печати документов',
    client: 'ООО «Сфера»',
    executor: 'Олег С.',
    status: 'resolved',
    priority: 'normal',
    createdAt: '3 октября, 10:15',
    category: 'Оборудование',
    slaDue: '3 октября, 14:15',
    description: 'Принтер не печатает документы из общего доступа.',
    comments: [
      { id: 'c1', author: 'Егор Сычёв', role: 'client', time: '10:15', timeLabel: '3 октября, 10:15', text: 'Проблема возникала у нескольких сотрудников.' },
      { id: 'c2', author: 'Олег Соколов', role: 'executor', time: '12:40', timeLabel: '3 октября, 12:40', text: 'Перезапустил службу печати, всё работает.' }
    ],
    timeline: [
      { id: 't1', time: '10:15', timeLabel: '3 октября, 10:15', text: 'Егор создал заявку' },
      { id: 't2', time: '10:50', timeLabel: '3 октября, 10:50', text: 'Оператор назначил Олега Соколова' },
      { id: 't3', time: '12:40', timeLabel: '3 октября, 12:40', text: 'Олег зафиксировал решение' }
    ]
  },
  {
    id: 'req-1036',
    number: '#1036',
    title: 'Изменить права доступа',
    client: 'АО «Вектор»',
    executor: 'Иван Петров',
    status: 'closed',
    priority: 'low',
    createdAt: '3 октября, 09:00',
    category: 'Доступ и учётные записи',
    slaDue: '4 октября, 09:00',
    description: 'Сотруднице отдела кадров нужны права на редактирование справочника.',
    comments: [
      { id: 'c1', author: 'Мария Смирнова', role: 'client', time: '09:00', timeLabel: '3 октября, 09:00', text: 'Права нужны к концу дня.' },
      { id: 'c2', author: 'Иван Петров', role: 'executor', time: '09:45', timeLabel: '3 октября, 09:45', text: 'Подготовил доступ, прошу проверить.' },
      { id: 'c3', author: 'Мария Смирнова', role: 'client', time: '10:05', timeLabel: '3 октября, 10:05', text: 'Всё работает, спасибо.' }
    ],
    timeline: [
      { id: 't1', time: '09:00', timeLabel: '3 октября, 09:00', text: 'Мария создала заявку' },
      { id: 't2', time: '09:15', timeLabel: '3 октября, 09:15', text: 'Оператор назначил Ивана Петрова' },
      { id: 't3', time: '09:45', timeLabel: '3 октября, 09:45', text: 'Иван зафиксировал решение' },
      { id: 't4', time: '10:05', timeLabel: '3 октября, 10:05', text: 'Заявка закрыта после подтверждения' }
    ]
  },
  {
    id: 'req-1035',
    number: '#1035',
    title: 'Ошибка авторизации в кабинете',
    client: 'ООО «Пульс»',
    executor: 'Не назначен',
    status: 'new',
    priority: 'normal',
    createdAt: '2 октября, 17:45',
    category: 'Программное обеспечение',
    slaDue: '3 октября, 17:45',
    description: 'Сотрудник не может войти в личный кабинет, пишет о неверном пароле.',
    comments: [],
    timeline: [
      { id: 't1', time: '17:45', timeLabel: '2 октября, 17:45', text: 'Роман Титов создал заявку' }
    ]
  },
  {
    id: 'req-1034',
    number: '#1034',
    title: 'Подключить почтовый ящик',
    client: 'ООО «Гранит»',
    executor: 'Брунгильда Б.',
    status: 'closed',
    priority: 'high',
    createdAt: '2 октября, 09:14',
    category: 'Интеграции',
    slaDue: '2 октября, 13:14',
    description: 'Общая почта отдела не подключается к корпоративному ящику поддержки.',
    comments: [
      { id: 'c1', author: 'Анна Власова', role: 'client', time: '09:14', timeLabel: '2 октября, 09:14', text: 'Почта не синхронизируется с момента обновления.' }
    ],
    timeline: [
      { id: 't1', time: '09:14', timeLabel: '2 октября, 09:14', text: 'Анна создала заявку' },
      { id: 't2', time: '10:20', timeLabel: '2 октября, 10:20', text: 'Оператор назначил Брунгильду Брунгильдовну' },
      { id: 't3', time: '11:50', timeLabel: '2 октября, 11:50', text: 'Заявка закрыта' }
    ]
  },
  {
    id: 'req-1033',
    number: '#1033',
    title: 'Недоступен файловый сервер',
    client: 'ООО «Атлас»',
    executor: 'Иван Петров',
    status: 'in-progress',
    priority: 'critical',
    createdAt: '2 октября, 08:30',
    category: 'Инфраструктура',
    slaDue: '2 октября, 11:30',
    description: 'Файловый сервер недоступен для отдела разработки, работники не могут открыть проекты.',
    comments: [
      { id: 'c1', author: 'Дарья Лобова', role: 'client', time: '08:30', timeLabel: '2 октября, 08:30', text: 'Весь отдел не может работать.' }
    ],
    timeline: [
      { id: 't1', time: '08:30', timeLabel: '2 октября, 08:30', text: 'Дарья создала заявку' },
      { id: 't2', time: '08:55', timeLabel: '2 октября, 08:55', text: 'Иван начал работу' }
    ]
  },
  {
    id: 'req-1032',
    number: '#1032',
    title: 'Изменить контакты компании',
    client: 'ООО «Сфера»',
    executor: 'Олег С.',
    status: 'resolved',
    priority: 'low',
    createdAt: '1 октября, 15:10',
    category: 'Справочные данные',
    slaDue: '2 октября, 15:10',
    description: 'Нужно обновить контактные данные и юридический адрес в профиле компании.',
    comments: [
      { id: 'c1', author: 'Егор Сычёв', role: 'client', time: '15:10', timeLabel: '1 октября, 15:10', text: 'Данные указаны в прикреплённых документах.' }
    ],
    timeline: [
      { id: 't1', time: '15:10', timeLabel: '1 октября, 15:10', text: 'Егор создал заявку' },
      { id: 't2', time: '16:00', timeLabel: '1 октября, 16:00', text: 'Олег зафиксировал решение' }
    ]
  },
  {
    id: 'req-1031',
    number: '#1031',
    title: 'Проверить интеграцию',
    client: 'АО «Вектор»',
    executor: 'Брунгильда Б.',
    status: 'waiting',
    priority: 'normal',
    createdAt: '1 октября, 12:00',
    category: 'Интеграции',
    slaDue: '2 октября, 12:00',
    description: 'Не проходит синхронизация между CRM и бухгалтерской системой, нужна проверка логов.',
    comments: [
      { id: 'c1', author: 'Мария Смирнова', role: 'client', time: '12:00', timeLabel: '1 октября, 12:00', text: 'Последняя синхронизация завершилась ошибкой.' }
    ],
    timeline: [
      { id: 't1', time: '12:00', timeLabel: '1 октября, 12:00', text: 'Мария создала заявку' },
      { id: 't2', time: '13:30', timeLabel: '1 октября, 13:30', text: 'Оператор назначил Брунгильду Брунгильдовну' }
    ]
  }
]

export const mockUser = {
  name: 'Брунгильда Брунгильдовна',
  initials: 'ББ',
  role: 'оператор' as const,
  email: 'operator@workflow.ru'
}