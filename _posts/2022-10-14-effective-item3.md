---
layout: post
title: 생성자나 열거 타입으로 싱글턴임을 보증하라.
tags: [java]
---


## 첫번째 방법: private 생성자 + public static final 필드
~~~java
public class Elvis {
   public static final Elvis INSTANCE =  new Elvis();
   private Elvis() {}
}
~~~

장점, 간결하고 싱글턴임을 API에 드러낼 수 있다.   
단점 1, 싱글톤을 사용하는 클라이언트 테스트하기 어려워진다.   
단점 2, 리플렉션으로 private 생성자를 호출할 수 있다.   
단점 3, 역직렬화 할 때 새로운 인스턴스가 생길 수 있다.   

## 두번째 방법: private 생성자 + 정적 팩터리 메서드
~~~java
public class Elvis {
   private static final Elvis INSTANCE = new Elvis();
   private Elvis() {}
   public static Elvis getInstance() { return INSTANCE; }
}
~~~

장점 1, API를 바꾸지 않고도 싱글턴이 아니게 변경할 수 있다.   
장점 2, 정적 팩터리를 제네릭 싱글턴 팩터리로 만들 수 있다.   
장점 3, 정적 팩터리의 메서드 참조를 공급자(`Supplier<Elvis>`)로 사용할 수 있다. (`Elvis::getInstance`)   
단점은 첫번째 방법과 같다.   

### 직렬화
첫번째, 두번째 방법으로 만든 싱글턴을 직렬화하려면 `Serializable` 구현만으로는 부족하다.   
모든 인스턴스 필드를 `transient`로 선언하고 `readResolve` 메서드를 제공해야 역직렬화 때 새 인스턴스가 생기지 않는다.

~~~java
// 싱글턴임을 보장해주는 readResolve 메서드
private Object readResolve() {
   // 진짜 Elvis를 반환하고, 가짜 Elvis는 가비지 컬렉터에 맡긴다.
   return INSTANCE;
}
~~~

## 세번째 방법: 열거 타입
~~~java
public enum Elvis {
   INSTANCE;
}
~~~

장점 1, 가장 간결하고 추가 노력 없이 직렬화할 수 있다.   
장점 2, 리플렉션 공격과 역직렬화로 새 인스턴스가 생기는 일을 완벽히 막아준다.   
단점, 만들려는 싱글턴이 Enum 외의 클래스를 상속해야 한다면 사용할 수 없다. (인터페이스 구현은 가능하다.)   

대부분 상황에서는 원소가 하나뿐인 열거 타입이 싱글턴을 만드는 가장 좋은 방법이다.