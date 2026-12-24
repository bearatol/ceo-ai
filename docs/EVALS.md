# Evals

[English](#english) · [Русский](#русский) · [简体中文](#简体中文)

## English

**Give CEO the task as usual.** In this checkout CEO uses Evals before starting
or assigning work. You see the level, reason and each numbered check with
its pass condition and criticality. To ask for a plan alone, select
`ceo-ai:evals` in the plugin or `ceo-ai-evals` in APM.

> Design checks for an export of paid orders. A and B are paid, 100 each.
> C was cancelled. Is it enough to check for two rows totalling 200?

Two copies of A would pass that test. Parse the file and compare the IDs
and amounts with the source. Accept A and B once each in either order. Reject
duplicates, omissions and cancelled orders. A plan describes the test. An
actual verdict requires the file and reliable source data.

- **Quick** shows the change and what must stay intact in one line, then proceeds.
- **Standard** lists the checks with the plan, including failure and regression
  cases. CEO waits for your approval of both.
- **Deep** adds a method, evidence and acceptance threshold for each ID. CEO
  waits for your approval before starting costly or hard-to-reverse work.

> Drop E3, add a check on amounts by order ID and switch to Deep.

CEO shows the revised checks and waits for approval at Standard or Deep.
If the original list was E1–E3, the new check is E4. E1 and E2 keep their
numbers. The report uses those same IDs for results and evidence or gaps.
Asking for a plan alone ends with the plan.

A confirmed violation of a requirement means `FAIL`. If evidence covers only
some requirements and none failed, the result is `PARTIAL`. A check without
evidence is `NOT_VERIFIED`. Only full verification earns `PASS`.
For example, if the row count is confirmed but the IDs are hidden, the ID
check is `NOT_VERIFIED` and the overall result is `PARTIAL`. Wait for the IDs
before accepting the export.

The v0.10.6 release predates Evals. In this checkout, if the host cannot
identify a trusted companion, CEO uses a basic inline check. This also covers
the CEO-only Python installer. Planning grants no extra permissions.

## Русский

**Поставьте задачу CEO как обычно.** В этой версии исходников CEO сам подключает
Evals до начала работы или передачи задачи исполнителю. Вы увидите уровень,
причину выбора, номер, условие успеха и важность каждой проверки. Если нужен
только план проверок, выберите `ceo-ai:evals` в плагине или `ceo-ai-evals` в APM.

> Составь проверки для выгрузки оплаченных заказов. A и B оплачены по 100 ₽,
> C отменён. Достаточно проверить, что в файле две строки на сумму 200 ₽?

Две копии заказа A тоже прошли бы такую проверку. Нужно сверить номера и суммы
с исходными данными. Заказы A и B должны встретиться ровно по одному разу
в любом порядке. Дубль, пропуск или отменённый заказ означают ошибку.
Чтобы сделать вывод о самой выгрузке, понадобятся файл и данные о заказах.

- **Quick** в одной строке показывает, что изменится и что важно сохранить.
  Работа продолжается сразу.
- **Standard** показывает план и список проверок, включая возможные ошибки.
  CEO ждёт, пока вы согласуете план вместе с проверками.
- **Deep** для каждой проверки указывает метод, нужные подтверждения и порог
  приёмки. До вашего согласия CEO не приступает к работе.

> Убери E3, добавь сверку сумм по номерам заказов и подними уровень до Deep.

CEO покажет обновлённый список и на уровнях Standard и Deep дождётся согласования.
Если в плане были E1–E3, новая проверка получит номер E4. Номера E1 и E2
сохранятся. В отчёте по каждому номеру будет результат и подтверждение или
объяснение, каких данных не хватило. Если вы просили только план, CEO остановится на нём.

Дубль заказа означает `FAIL`. Если число строк подтверждено, но номера
заказов скрыты, проверка номеров получает `NOT_VERIFIED`, а общий итог —
`PARTIAL`. С приёмкой стоит подождать до сверки номеров. Если доказательств
нет ни по одному требованию, общий итог — `NOT_VERIFIED`. Для `PASS` нужны
подтверждения по всем обязательным требованиям.

В релизе 0.10.6 отдельного навыка Evals ещё нет. В текущих исходниках CEO
сам намечает базовые проверки, если приложение не может подтвердить источник
Evals или установлен только CEO через Python. План проверок не даёт новых прав.

## 简体中文

**像平时一样把任务交给 CEO。** 在当前源码中，CEO 会在执行或分派任务前自动调用 Evals，
列出检查级别、选择理由，以及每项检查的编号、通过条件和重要程度。只需要检查方案时，
在插件中选择 `ceo-ai:evals`，使用 APM 时选择 `ceo-ai-evals`。

> 请为已付款订单的导出设计检查方案。A 和 B 各付了 100 元，C 已取消。
> 只检查两行数据、合计 200 元，够吗？

如果 A 重复出现两次，也会通过这项检查。应解析文件，逐项核对原始订单编号和金额。
A 和 B 应各出现一次，顺序不限。重复、遗漏或包含已取消的订单均为错误。
要判定实际导出是否合格，还需要导出文件和可靠的原始数据。

- **Quick** 用一行说明要修改和保留的内容，然后直接继续。
- **Standard** 随计划列出检查项，包括边界情况和回归检查，等您一并确认后再执行。
- **Deep** 为每项检查列出方法、证据和验收门槛，等您确认详细方案后再执行。

> 删除 E3，增加按订单编号核对金额的检查，并将级别提升到 Deep。

CEO 会展示更新后的清单，在 Standard 和 Deep 级别等待您重新确认。如果原清单为 E1–E3，
新检查项的编号为 E4，E1 和 E2 保持不变。最终报告按相同编号列出结果和证据或证据缺口。
如果只要求方案，CEO 提交方案后就会停止。

确认违反任一必要条件即为 `FAIL`。部分条件已有证据、其余未验证且没有已知违规时为
`PARTIAL`。缺少证据的检查标记为 `NOT_VERIFIED`。所有必要条件验证通过后才可判定为 `PASS`。
例如，行数已确认，但订单编号被隐藏，则编号检查为 `NOT_VERIFIED`，整体为 `PARTIAL`。
应在核对编号后再验收。

v0.10.6 发布版尚未包含 Evals。在当前源码中，如果无法确认 Evals 来自可信的同一安装包，
或使用 Python 仅安装了 CEO，CEO 会直接制定基本检查。检查方案不会授予额外权限。
