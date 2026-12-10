---
# 샘플 글 (draft: true → 개발 서버에서만 보임)
title: '@Transactional 전파 옵션 한 번에 정리하기'
description: REQUIRED와 REQUIRES_NEW의 차이, 그리고 자주 하는 실수
date: 2026-11-20
tags: [Spring, Java, Transaction]
draft: true
---

트랜잭션 안에서 다른 트랜잭션 메서드를 호출하면 어떻게 될까요? 이걸 정하는 게 **전파(propagation)** 옵션입니다.

## 옵션 비교

| 옵션 | 기존 트랜잭션 있음 | 기존 트랜잭션 없음 |
|---|---|---|
| `REQUIRED` (기본값) | 참여 | 새로 시작 |
| `REQUIRES_NEW` | 보류하고 새로 시작 | 새로 시작 |
| `SUPPORTS` | 참여 | 트랜잭션 없이 실행 |
| `MANDATORY` | 참여 | 예외 |
| `NOT_SUPPORTED` | 보류하고 트랜잭션 없이 실행 | 트랜잭션 없이 실행 |
| `NEVER` | 예외 | 트랜잭션 없이 실행 |
| `NESTED` | 세이브포인트 생성 | 새로 시작 |

## 예시: 주문 실패해도 로그는 남기기

```java
@Service
@RequiredArgsConstructor
public class OrderService {

    private final AuditLogService auditLogService;

    @Transactional
    public void placeOrder(Order order) {
        auditLogService.write("주문 시도: " + order.getId());
        // 여기서 예외가 나면 주문은 롤백되지만 로그는 남아야 한다
        validateStock(order);
        orderRepository.save(order);
    }
}

@Service
public class AuditLogService {

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void write(String message) {
        auditLogRepository.save(new AuditLog(message));
    }
}
```

`REQUIRES_NEW`는 별도 트랜잭션으로 커밋되므로 바깥 주문 트랜잭션이 롤백돼도 로그는 남습니다.

## 자주 하는 실수

> 같은 클래스 안에서 `this.write()`처럼 호출하면 전파 옵션이 **적용되지 않습니다.**

스프링 트랜잭션은 프록시로 동작하기 때문에, 프록시를 거치지 않는 내부 호출에는 `@Transactional`이 끼어들 수 없습니다. 위 예시처럼 별도 빈으로 분리하는 게 가장 깔끔합니다.
