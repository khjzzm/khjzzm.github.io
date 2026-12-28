---
layout: post
title: equals는 일반 규약을 지켜 재정의 하라
tags: [java]
---


## equals를 재정의 하면 안 되는 경우

- 각 인스턴스가 본질적으로 고유 한 경우 - 값이 아닌 동작을 표현하는 클래스의 경우 (Thread가 좋은 예이다.)
- 인스턴스의 논리적 동치성 (Logical Equality)를 검사할 일이 없는 경우 - java.util.regex.Pattern의 equals는 내부의 정규표현식이 같은지를 검사하는 메서드이다.
- 상위 클래스에서 재정의한 equals가 하위 클래스에서도 적용 되는 경우 - Set, Map, List의 경우 Abstract(Type)의 equals를 쓴다.
- 클래스가 private이거나, package-private여서 equals를 호출할 일이 없는 경우
- 싱글턴을 보장하는 클래스(인스턴스 통제 클래스, Enum (열거타입)) 인 경우 - 객체 간 동등성, 동일성이 보장된다.

## equals 메서드 재정의 일반 규약

1. 반사성(reflexivity)
   - null이 아닌 모든 참조 값 x에 대해, x.equals(x)는 true다.
2. 대칭성(symmetry)
   - null이 아닌 모든 참조 값 x, y에 대해, x.equals(y)가 true면 y.equals(x)도 true다.
   - CaseInsensitiveString

   ~~~java
   // 대칭성을 위반한 클래스
   public final class CaseInsensitiveString{
     private final String s;

     public CaseInsensitiveString(String s){
       this.s = Objects.requireNonNull(s);
     }

     // 대칭성 위배!
     @Override public boolean equals(Object o){
       if(o instanceof CaseInsensitiveString)
         return s.equalsIgnoreCase(((CaseInsensitiveString) o).s);
       if(o instanceof String) // 한방향으로만 작동한다.
         return s.equalsIgnoreCase((String) o);
       return false;
     }
   }
   ~~~

   - CaseInsensitiveString의 equals는 String을 알고 있지만, String의 equals는 CaseInsensitiveString을 모른다.
   - 해결하려면 String과도 연동하겠다는 생각을 버리고, 같은 타입끼리만 비교한다.
3. 추이성(transitivity)
   - null이 아닌 모든 참조 값 x, y, z에 대해, x.equals(y)가 true이고 y.equals(z)도 true면 x.equals(z)도 true다.
   - 상위 클래스에 없는 새로운 필드를 하위 클래스에 추가할 때 깨지기 쉽다. (Point를 확장한 ColorPoint)
   - 구체 클래스를 확장해 새로운 값을 추가하면서 equals 규약을 만족시킬 방법은 존재하지 않는다.
   - 상속 대신 컴포지션을 사용하면 우회할 수 있다. (ColorPoint가 Point를 필드로 갖는다.)
4. 일관성(consistency)
   - null이 아닌 모든 참조 값 x, y에 대해, x.equals(y)를 반복해서 호출하면 항상 true를 반환하거나 항상 false를 반환한다.
   - 불변 객체는 한번 다르면 끝까지 달라야 한다.
   - equals의 판단에 신뢰할 수 없는 자원이 끼어들면 안 된다. (java.net.URL의 equals는 호스트의 IP 주소를 이용해 비교한다.)
5. null-아님
   - null이 아닌 모든 참조 값 x에 대해, x.equals(null)은 false다.
   - 명시적으로 null 검사를 할 필요는 없다. instanceof 연산자는 첫 번째 피연산자가 null이면 false를 반환한다.

## 양질의 equals 메서드 구현 방법

1. == 연산자를 사용해 입력이 자기 자신의 참조인지 확인한다.
2. instanceof 연산자로 입력이 올바른 타입인지 확인한다.
3. 입력을 올바른 타입으로 형변환한다.
4. 입력 객체와 자기 자신의 대응되는 '핵심' 필드들이 모두 일치하는지 하나씩 검사한다.

## 주의 사항

- equals를 재정의할 땐 hashCode도 반드시 재정의하자. (아이템 11)
- 너무 복잡하게 해결하려 들지 말자. 필드들의 동치성만 검사해도 규약을 어렵지 않게 지킬 수 있다.
- Object 외의 타입을 매개변수로 받는 equals 메서드는 선언하지 말자. (재정의가 아니라 다중정의가 된다.)
- 꼭 필요한 경우가 아니면 equals를 재정의하지 말자. 직접 작성하는 대신 AutoValue, Lombok, record를 쓸 수도 있다.
