import{R as e}from"./iframe-CJUrZ_AS.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CBrGbJFr.js";import{R as h}from"./zIndexSlice-DapLkUlh.js";import{C as g}from"./ComposedChart-DyBZ6STi.js";import{L as x}from"./Line-CeHjy0dc.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BhFPEpg1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bnn7lS7Q.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-CtZAy6Qd.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-B_XmAwBu.js";import"./index-CQN1AuWu.js";import"./index-Bb6SfdH8.js";import"./Layer-DC-REsOw.js";import"./Text-DFAU42Eg.js";import"./ZIndexLayer-Drdv0erG.js";import"./Label-Dot1A4od.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Byw8v3FN.js";import"./types-x_Gid9jH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-GynorgPN.js";import"./index-DtB3nTpZ.js";import"./index-D8BuFEFa.js";import"./axisSelectors-Gm3k7wP2.js";import"./RechartsWrapper-D2Ytsesk.js";import"./index-Doyi1zkt.js";import"./fillDefinitions-Bjx9Sk88.js";import"./CartesianChart-BQnIDakD.js";import"./chartDataContext-DRYP26Gd.js";import"./CategoricalChart-BVYymppw.js";import"./getMaxDotSize-DQUg1AMg.js";import"./dataEntryStyles-MxEdJsJh.js";import"./Curve-BushbG_g.js";import"./step-BPO4dQUu.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C5p4yHd7.js";import"./ActivePoints-BWBFxFp0.js";import"./Dot-BuDtQFr8.js";import"./Symbols-CpeREEXm.js";import"./symbol-DPmoXa04.js";import"./activeStyles-B-VSuk3X.js";import"./ErrorBarContext-DBMUBjnL.js";import"./SetGraphicalItem-BmkbNHGD.js";import"./ActiveShapeUtils-DAI3ALcw.js";import"./useEffectiveDataKey-BYkaCK75.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Qg3W8Kpi.js";import"./Rectangle-B1zc0nKg.js";import"./util-Dxo8gN5i.js";import"./Sector-B09MZLvM.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
