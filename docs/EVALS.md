# Evals

[English](#english) · [Русский](#русский) · [简体中文](#简体中文)

## English

**Give CEO the task as usual.** In this checkout CEO uses Evals before starting
or assigning work, then checks the result against the same criteria. For a
small edit you just get the answer. To ask for a plan alone, select
`ceo-ai:evals` in the plugin or `ceo-ai-evals` in APM.

> Design checks for an export of paid orders. A and B are paid, 100 each.
> C was cancelled. Is it enough to check for two rows totalling 200?

Two copies of A would pass that test. Parse the file and compare the IDs
and amounts with the source. Accept A and B once each in either order. Reject
duplicates, omissions and cancelled orders. A plan describes the test. An
actual verdict requires the file and reliable source data.

- **Quick** checks a small change and what must stay intact.
- **Standard** adds a boundary case and a check for regressions.
- **Deep** adds scrutiny for costly or hard-to-reverse decisions, with
  independent review, a baseline and repeat trials where relevant and authorized.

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
Evals до начала работы или передачи задачи исполнителю. Затем сверяет результат
с теми же критериями. Для простой правки вы получите сразу ответ. Если нужен
только план проверок, выберите `ceo-ai:evals` в плагине или `ceo-ai-evals` в APM.

> Составь проверки для выгрузки оплаченных заказов. A и B оплачены по 100 ₽,
> C отменён. Достаточно проверить, что в файле две строки на сумму 200 ₽?

Две копии заказа A тоже прошли бы такую проверку. Нужно сверить номера и суммы
с исходными данными. Заказы A и B должны встретиться ровно по одному разу
в любом порядке. Дубль, пропуск или отменённый заказ означают ошибку.
Чтобы сделать вывод о самой выгрузке, понадобятся файл и данные о заказах.

- **Quick** проверяет простую правку и то, что важно сохранить.
- **Standard** добавляет пограничный случай и проверку того, что работало раньше.
- **Deep** подходит для дорогих или труднообратимых решений. При необходимости
  и в пределах разрешений он добавляет независимую проверку, сравнение
  с исходным вариантом и повторные прогоны.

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
完成后按同一组标准核对结果。简单修改会直接给出答案。只需要检查方案时，
在插件中选择 `ceo-ai:evals`，使用 APM 时选择 `ceo-ai-evals`。

> 请为已付款订单的导出设计检查方案。A 和 B 各付了 100 元，C 已取消。
> 只检查两行数据、合计 200 元，够吗？

如果 A 重复出现两次，也会通过这项检查。应解析文件，逐项核对原始订单编号和金额。
A 和 B 应各出现一次，顺序不限。重复、遗漏或包含已取消的订单均为错误。
要判定实际导出是否合格，还需要导出文件和可靠的原始数据。

- **Quick** 检查简单修改和必须保留的内容。
- **Standard** 增加边界情况和回归检查。
- **Deep** 适用于代价高或难以撤销的决策。根据需要在授权范围内加入独立复核、基线对比和重复测试。

确认违反任一必要条件即为 `FAIL`。部分条件已有证据、其余未验证且没有已知违规时为
`PARTIAL`。缺少证据的检查标记为 `NOT_VERIFIED`。所有必要条件验证通过后才可判定为 `PASS`。
例如，行数已确认，但订单编号被隐藏，则编号检查为 `NOT_VERIFIED`，整体为 `PARTIAL`。
应在核对编号后再验收。

v0.10.6 发布版尚未包含 Evals。在当前源码中，如果无法确认 Evals 来自可信的同一安装包，
或使用 Python 仅安装了 CEO，CEO 会直接制定基本检查。检查方案不会授予额外权限。
